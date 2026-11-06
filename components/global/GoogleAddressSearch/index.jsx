import { useState, useRef, useEffect } from "react";
import {
  Wrapper,
  InputBox,
  LeadingIconSlot,
  TriggerInput,
  Chevron,
  Panel,
  Item,
  ItemMain,
  ItemSecondary,
} from "./elements";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SearchIcon from "@mui/icons-material/Search";
import {
  getGoogleSuggestionFunction,
  getGooglePlaceDetailFunction,
} from "../../../api/saga";

/**
 * Reusable Google Places (v1) address autocomplete.
 *
 * @param {string} placeholder
 * @param {string} city      — city key matching CITY_BBOX_GOOGLE (e.g. "kuala_lumpur"); used for bbox restriction
 * @param {(detail: { latitude, longitude, displayName, placeId }) => void} onSelect
 */
const GoogleAddressSearch = ({
  placeholder = "Search address",
  city = "jakarta",
  onSelect,
}) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const debounceRef = useRef(null);

  // close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // debounced Google autocomplete
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const q = query.trim();
    if (!q) {
      setSuggestions([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      const res = await getGoogleSuggestionFunction({ name: q }, city);
      const list = res?.data?.suggestions ?? [];
      setSuggestions(
        list
          .filter((s) => s.placePrediction)
          .map((s) => {
            const p = s.placePrediction;
            return {
              placeId: p.placeId,
              text: p.text?.text ?? "",
              mainText: p.structuredFormat?.mainText?.text ?? "",
              secondaryText: p.structuredFormat?.secondaryText?.text ?? "",
            };
          }),
      );
      setLoading(false);
    }, 300);

    return () => debounceRef.current && clearTimeout(debounceRef.current);
  }, [query, city]);

  const handleSelect = async (suggestion) => {
    setOpen(false);
    setQuery(suggestion.mainText || suggestion.text);

    const res = await getGooglePlaceDetailFunction(suggestion.placeId);
    const loc = res?.data?.location;
    if (loc) {
      onSelect?.({
        latitude: loc.latitude,
        longitude: loc.longitude,
        displayName: res?.data?.displayName?.text ?? suggestion.text,
        placeId: suggestion.placeId,
      });
    }
  };

  const showPanel = open && (loading || suggestions.length > 0 || query.trim());

  return (
    <Wrapper ref={containerRef}>
      <InputBox>
        <LeadingIconSlot>
          <SearchIcon style={{ fontSize: 20, color: "#9CA3AF" }} />
        </LeadingIconSlot>
        <TriggerInput
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Chevron $isOpen={open} onClick={() => setOpen((p) => !p)}>
          <ExpandMoreIcon />
        </Chevron>
      </InputBox>

      {showPanel && (
        <Panel>
          {loading ? (
            <li className="empty-state">Searching…</li>
          ) : suggestions.length === 0 ? (
            <li className="empty-state">No results</li>
          ) : (
            suggestions.map((s) => (
              <Item key={s.placeId} onClick={() => handleSelect(s)}>
                <ItemMain>{s.mainText || s.text}</ItemMain>
                {s.secondaryText && (
                  <ItemSecondary>{s.secondaryText}</ItemSecondary>
                )}
              </Item>
            ))
          )}
        </Panel>
      )}
    </Wrapper>
  );
};

export default GoogleAddressSearch;
