import { useState, useRef, useEffect } from "react";
import {
  Wrapper,
  InputBox,
  LeadingIconSlot,
  TriggerInput,
  TriggerButton,
  Chevron,
  Panel,
  Item,
} from "./elements";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const SearchDropdown = ({
  options = [],
  selectedValue,
  onSelect,
  placeholder = "Type here",
  leadingIcon,
  searchable = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef(null);

  const displayLabel =
    options.find((o) => o.value === selectedValue)?.label ?? "";

  const filtered = searchable
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(search.toLowerCase()),
      )
    : options;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (value) => {
    onSelect(value);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <Wrapper ref={containerRef}>
      <InputBox>
        {leadingIcon && <LeadingIconSlot>{leadingIcon}</LeadingIconSlot>}

        {searchable ? (
          <TriggerInput
            value={isOpen ? search : displayLabel}
            placeholder={placeholder}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => setSearch(e.target.value)}
          />
        ) : (
          <TriggerButton
            type="button"
            $hasValue={!!displayLabel}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {displayLabel || placeholder}
          </TriggerButton>
        )}

        <Chevron
          $isOpen={isOpen}
          onClick={() => !searchable && setIsOpen((p) => !p)}
        >
          <ExpandMoreIcon />
        </Chevron>
      </InputBox>

      {isOpen && (
        <Panel>
          {filtered.length === 0 ? (
            <li className="empty-state">No results found</li>
          ) : (
            filtered.map((opt) => (
              <Item
                key={opt.value}
                $active={opt.value === selectedValue}
                onClick={() => handleSelect(opt.value)}
              >
                {opt.label}
              </Item>
            ))
          )}
        </Panel>
      )}
    </Wrapper>
  );
};

export default SearchDropdown;
