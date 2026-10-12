import React, { useState } from "react";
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
 */
const CriticalRoadRanking = ({
  roads = [],
  onSelect,
  selectedRoad,
}) => {
  const [searchValue, setSearchValue] = useState(selectedRoad || "");

  const roadOptions = roads.map((r) => ({
    value: r.id,
    label: r.name,
  }));

  const handleSelect = (value) => {
    setSearchValue(value);
    if (onSelect) onSelect(value);
  };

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

      <RoadList>
        {roads.map((road) => (
          <RoadListItem
            key={road.id}
            $active={road.id === searchValue}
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
        ))}
      </RoadList>

      <RoadCountFooter>
        {roads.length} of {roads.length} roads
      </RoadCountFooter>
    </RankingCard>
  );
};

export default CriticalRoadRanking;
