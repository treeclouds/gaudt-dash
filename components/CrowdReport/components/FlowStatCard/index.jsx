import React from "react";
import {
  StatCard,
  StatLabel,
  StatValueRow,
  StatValue,
  StatUnit,
  StatSubtitle,
} from "../../element";

/**
 * FlowStatCard — a single KPI tile (Average Speed / Distance / Duration, etc.)
 *
 * Props:
 *  - label:    small grey title (e.g. "Average Speed")
 *  - value:    big bold number (e.g. "48.41")
 *  - unit:     small grey unit (e.g. "km/h")
 *  - subtitle: small grey subtitle (e.g. "Median 49.79 km/h")
 *  - accent:   left-border colour, defaults to project blue (#3b82f6)
 */
const FlowStatCard = ({
  label,
  value,
  unit,
  subtitle,
  accent = "#3b82f6",
  isLoading = false,
}) => {
  return (
    <StatCard $accent={accent}>
      <StatLabel>{label}</StatLabel>
      <StatValueRow>
        <StatValue>{isLoading ? "—" : value}</StatValue>
        {!isLoading && unit && <StatUnit>{unit}</StatUnit>}
      </StatValueRow>
      {subtitle && <StatSubtitle>{isLoading ? "Loading…" : subtitle}</StatSubtitle>}
    </StatCard>
  );
};

export default FlowStatCard;
