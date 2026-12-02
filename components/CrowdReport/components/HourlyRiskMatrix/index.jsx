import React from "react";
import {
  MatrixCard,
  MatrixHeader,
  MatrixTitleGroup,
  MatrixTitleMark,
  MatrixTitle,
  MatrixSubtitle,
  MatrixTable,
  MatrixThead,
  StateHeadCell,
  MatrixRow,
  HourCell,
  HeatCell,
  RowTotal,
  CompactCell,
  StateChip,
  StateDot,
  LegendRow,
  LegendItem,
  LegendSwatch,
  MatrixEmpty,
} from "./element";

// Fixed widths for the two non-state columns. With `table-layout: fixed` the 9
// state columns then divide whatever width is left between them.
const HOUR_COLUMN_WIDTH = "72px";
const TOTAL_COLUMN_WIDTH = "80px";

// "#D7191C" → "215, 25, 28". Returns null for anything that isn't a 6-digit hex.
const hexToRgb = (hex) => {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
  if (!match) return null;

  const h = match[1];
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);

  return `${r}, ${g}, ${b}`;
};

// Translucent wash over white. Alpha scales with the cell's share of the
// largest value, floored so a single segment is still visible and capped so
// the darkest state stays light enough for dark text.
const tint = (hex, ratio) => {
  const rgb = hexToRgb(hex) ?? "153, 153, 153";
  const alpha = 0.12 + 0.55 * Math.min(Math.max(ratio, 0), 1);

  return `rgba(${rgb}, ${alpha.toFixed(3)})`;
};

// Full-strength colour, used for the dot that carries the state hue in the
// compact view where the chip background is only a wash.
const solid = (hex) => `rgb(${hexToRgb(hex) ?? "153, 153, 153"})`;

// Only used when the API omits hour_label. The API sends "13PM".."23PM" —
// display those verbatim, this is just a fallback.
const hourLabel = (h) => {
  if (h === 0) return "12AM";
  return h < 12 ? `${h}AM` : `${h - 12}PM`;
};

// Column headers are long class names and the expanded grid only has room for
// ~56px per column, so use a short form there. The full name stays in the
// title attribute and in the legend beneath the table.
const SHORT_LABELS = {
  "Compound hotspot": "Compound",
  "Sudden burst on crowded road": "Sudden burst",
  "Surge with no spare capacity": "Surge",
  "Chronic overcrowding": "Chronic",
  "Early warning": "Early",
  "Capacity mismatch": "Capacity",
  "Busy but stable": "Busy",
  Neutral: "Neutral",
  Unclassified: "Unclass.",
};

const shortLabel = (label) =>
  SHORT_LABELS[label] ?? String(label).split(" ")[0];

const isHex = (value) => /^#[0-9a-fA-F]{3,8}$/.test(String(value || "").trim());

const sumOf = (values) => values.reduce((acc, value) => acc + value, 0);

// Keeps only the states present in a row, highest tier first.
const toStates = (columns, cells) =>
  columns
    .map((column, index) => ({ ...column, value: cells[index] }))
    .filter((state) => state.value > 0)
    .sort((a, b) => (b.tier ?? -1) - (a.tier ?? -1));

// Normalizes the raw response into { columns, rows, maxCell, hasAnyValue }.
// The response is flat: classes[] describes the columns, by_hour[] the rows.
const buildModel = (matrix) => {
  const rawClasses = Array.isArray(matrix?.classes) ? matrix.classes : [];
  const rawRows = Array.isArray(matrix?.by_hour) ? matrix.by_hour : [];

  let columns = rawClasses
    .filter((cls) => cls && typeof cls.class === "string" && cls.class)
    .map((cls) => ({
      key: cls.class,
      label: cls.class,
      short: shortLabel(cls.class),
      tier: cls.tier ?? null,
      color: isHex(cls.color) ? cls.color.trim() : "#999999",
      total: Number(cls.total_roads) || 0,
    }))
    .sort((a, b) => (b.tier ?? -1) - (a.tier ?? -1));

  // Fallback: derive the columns from the by_hour row keys when the backend
  // omits `classes`. Keeps the table rendering (in grey) instead of empty.
  if (!columns.length && rawRows.length) {
    columns = Object.keys(rawRows[0])
      .filter(
        (key) => key !== "hour" && key !== "hour_label" && key !== "total_roads",
      )
      .map((key) => ({
        key,
        label: key,
        short: shortLabel(key),
        tier: null,
        color: "#999999",
        total: 0,
      }));
  }

  let rows = rawRows.map((row) => {
    const hour = Number(row?.hour);
    const cells = columns.map((col) => Number(row?.[col.key]) || 0);

    return {
      hour,
      label: row?.hour_label ?? hourLabel(hour),
      cells,
      // total_roads isn't guaranteed to equal the sum of the class values —
      // fall back to the sum when the API omits it.
      total: Number(row?.total_roads) || sumOf(cells),
      states: toStates(columns, cells),
    };
  });

  // Fallback: no by_hour — build rows from each class's hourly_roads, which
  // are keyed by hour label.
  if (!rows.length && rawClasses.length) {
    const labels = Array.isArray(matrix?.hour_labels) ? matrix.hour_labels : [];
    const hours = Array.isArray(matrix?.hours) ? matrix.hours : [];
    const labelsToUse = labels.length ? labels : hours.map(hourLabel);

    rows = labelsToUse.map((label, index) => {
      const cells = columns.map((col) => {
        const source = rawClasses.find((cls) => cls.class === col.key);
        return Number(source?.hourly_roads?.[label]) || 0;
      });

      return {
        hour: Number(hours[index] ?? index),
        label,
        cells,
        total: sumOf(cells),
        states: toStates(columns, cells),
      };
    });
  }

  const maxCell = rows.reduce(
    (max, row) => row.cells.reduce((m, value) => Math.max(m, value), max),
    0,
  );

  const hasAnyValue = rows.some(
    (row) => row.total > 0 || row.cells.some((value) => value > 0),
  );

  return { columns, rows, maxCell, hasAnyValue };
};

const HourlyRiskMatrix = ({
  matrix = null,
  isLoading = false,
  roadName = null,
  fullWidth = false,
}) => {
  const { columns, rows, maxCell, hasAnyValue } = buildModel(matrix);
  const hasData = rows.length > 0 && hasAnyValue;

  const renderContent = () => {
    if (isLoading) {
      return <MatrixEmpty>Loading hourly matrix...</MatrixEmpty>;
    }

    if (!roadName) {
      return <MatrixEmpty>Select a road to view its hourly matrix</MatrixEmpty>;
    }

    if (!rows.length) {
      return <MatrixEmpty>No hourly data for this road</MatrixEmpty>;
    }

    if (!hasAnyValue) {
      return <MatrixEmpty>No risk events recorded in this range</MatrixEmpty>;
    }

    return (
      <MatrixTable>
        <MatrixThead>
          <tr>
            <th style={{ width: HOUR_COLUMN_WIDTH, textAlign: "left" }}>Hour</th>
            {fullWidth ? (
              columns.map((col) => (
                <StateHeadCell key={col.key} title={col.label}>
                  {col.label}
                </StateHeadCell>
              ))
            ) : (
              <th style={{ textAlign: "left" }}>States</th>
            )}
            <th style={{ width: TOTAL_COLUMN_WIDTH }}>Total</th>
          </tr>
        </MatrixThead>
        <tbody>
          {rows.map((row) => (
            <MatrixRow key={row.hour}>
              <HourCell>{row.label}</HourCell>
              {fullWidth ? (
                columns.map((col, index) => {
                  const value = row.cells[index];
                  const ratio = maxCell ? value / maxCell : 0;

                  return (
                    <td key={col.key}>
                      <HeatCell
                        $bg={value > 0 ? tint(col.color, ratio) : "transparent"}
                        $fg={value > 0 ? "#1f2937" : "#d1d5db"}
                        title={`${col.label} · ${row.label}: ${value}`}
                      >
                        {value}
                      </HeatCell>
                    </td>
                  );
                })
              ) : (
                <td>
                  {row.states.length ? (
                    <CompactCell>
                      {row.states.map((state) => (
                        <StateChip
                          key={state.key}
                          $bg={tint(
                            state.color,
                            maxCell ? state.value / maxCell : 0,
                          )}
                          title={state.label}
                        >
                          <StateDot $color={solid(state.color)} />
                          {state.short}: {state.value}
                        </StateChip>
                      ))}
                    </CompactCell>
                  ) : (
                    <span style={{ color: "#d1d5db" }}>—</span>
                  )}
                </td>
              )}
              <td>
                <RowTotal>{row.total}</RowTotal>
              </td>
            </MatrixRow>
          ))}
        </tbody>
      </MatrixTable>
    );
  };

  return (
    <MatrixCard $fullWidth={fullWidth}>
      <MatrixHeader>
        <MatrixTitleGroup>
          <MatrixTitleMark />
          <MatrixTitle>24-Hour Temporal Event Matrix</MatrixTitle>
        </MatrixTitleGroup>
      </MatrixHeader>
      <MatrixSubtitle>
        Road segments per risk state, hourly across 24 hours
        {!fullWidth && " · expand the panel for the full breakdown"}
      </MatrixSubtitle>
      {renderContent()}
      {fullWidth && hasData && (
        <LegendRow>
          {columns.map((col) => (
            <LegendItem key={col.key}>
              <LegendSwatch $color={col.color} />
              {col.label}
            </LegendItem>
          ))}
        </LegendRow>
      )}
    </MatrixCard>
  );
};

export default HourlyRiskMatrix;
