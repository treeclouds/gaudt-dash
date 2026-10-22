import React, { useState, useRef, useEffect } from "react";
import {
  RankingCard,
  RankingTitle,
  RoadSearchWrapper,
  RoadList,
  RoadListItem,
  RoadRank,
  RoadName,
  RoadMetric,
  RoadCountFooter,
  RoadEmpty,
} from "./element";
import SearchDropdownGlobal from "../../../global/SearchDropdown";
import SearchIcon from "@mui/icons-material/Search";

/**
 * CriticalRoadRanking — ranked list of roads with searchable dropdown.
 *
 * Props:
 *  - roads: Array of { id, name, rank, metric?, metricLabel? }
 *  - onSelect: (roadId) => void
 *  - selectedRoad: string | null
 *  - isLoading: boolean
 */
const CriticalRoadRanking = ({
  roads = [],
  onSelect,
  selectedRoad,
  isLoading = false,
}) => {
  const [searchValue, setSearchValue] = useState(selectedRoad || "");
  const [flashId, setFlashId] = useState(null);
  const listRef = useRef(null);
  const itemRefs = useRef({});
  const flashTimer = useRef(null);

  const roadOptions = roads.map((r) => ({
    value: r.id,
    label: r.name,
  }));

  const handleSelect = (value) => {
    setSearchValue(value);
    if (onSelect) onSelect(value);

    // brief highlight so the eye lands on the row the user picked
    setFlashId(value);
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlashId(null), 1400);
  };

  // Scroll the selected row into the middle of the list
  useEffect(() => {
    if (!searchValue) return;

    const list = listRef.current;
    const node = itemRefs.current[searchValue];
    if (!list || !node) return;

    const listRect = list.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();
    const delta =
      nodeRect.top - listRect.top - list.clientHeight / 2 + nodeRect.height / 2;

    list.scrollTo({ top: list.scrollTop + delta, behavior: "smooth" });
  }, [searchValue, roads]);

  useEffect(() => () => clearTimeout(flashTimer.current), []);

  return (
    <RankingCard>
      <RankingTitle>Critical Road Ranking</RankingTitle>

      <RoadSearchWrapper>
        <SearchDropdownGlobal
          leadingIcon={<SearchIcon />}
          options={roadOptions}
          selectedValue={searchValue}
          onSelect={handleSelect}
          placeholder="Search road name..."
          searchable={true}
        />
      </RoadSearchWrapper>

      <RoadList ref={listRef}>
        {isLoading ? (
          <RoadEmpty>Loading roads...</RoadEmpty>
        ) : roads.length === 0 ? (
          <RoadEmpty>No road data</RoadEmpty>
        ) : (
          roads.map((road) => (
            <RoadListItem
              key={road.id}
              ref={(el) => {
                itemRefs.current[road.id] = el;
              }}
              $active={road.id === searchValue}
              $flash={road.id === flashId}
              onClick={() => handleSelect(road.id)}
            >
              <RoadRank>#{road.rank}</RoadRank>
              <RoadName>{road.name}</RoadName>
              {road.metric !== undefined && (
                <RoadMetric>
                  {road.metric}
                  {road.metricLabel && ` ${road.metricLabel}`}
                </RoadMetric>
              )}
            </RoadListItem>
          ))
        )}
      </RoadList>

      <RoadCountFooter>
        {isLoading ? "Loading..." : `${roads.length} roads`}
      </RoadCountFooter>
    </RankingCard>
  );
};

export default CriticalRoadRanking;
