import React from "react";
import {
  StatRow,
  StatRowLabel,
  StatRowValue,
  StatRowNumber,
  StatRowUnit,
} from "../../element";

/**
 * FlowStatCard — a single row inside the combined stats panel.
 * Renders as "Label ................ value unit" with a hairline divider
 * between rows (the divider is owned by the parent StatPanel wrapper).
 *
 * Props:
 *  - label:     small grey label (e.g. "Average Speed")
 *  - value:     bold number (e.g. "48.41")
 *  - unit:      small muted unit (e.g. "km/h")
 *  - isLoading: shows an em-dash while the API is in flight
 */
const FlowStatCard = ({ label, value, unit, isLoading = false }) => {
  return (
    <StatRow>
      <StatRowLabel>{label}</StatRowLabel>
      <StatRowValue>
        <StatRowNumber>{isLoading ? "—" : value}</StatRowNumber>
        {!isLoading && unit && <StatRowUnit>{unit}</StatRowUnit>}
      </StatRowValue>
    </StatRow>
  );
};

export default FlowStatCard;
