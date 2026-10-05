// components/elements.js

import styled, { keyframes } from "styled-components";

// === Outer panel container ===
// The parent grid supplies a fixed height (`calc(100vh - 116px)`), so this
// wrapper fills it and is the single scroll surface for the whole right
// column. Inner sections never cap their own height — that was cutting text
// inside each accordion and is intentionally not done here.
export const PanelWrapper = styled.div`
  background: #ffffff;
  border-radius: 6px;
  padding: 14px 16px;
  height: 100%;
  min-height: 0; // required for the outer grid item to actually constrain height
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  font-family:
    Inter,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    sans-serif;

  // subtle scrollbar
  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background: #d0d5dd;
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: #98a2b3;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;

// === Panel-level title (e.g. panel header bar) ===
export const PanelTitle = styled.h2`
  color: #101828;
  margin: 0;
  padding-bottom: 10px;
  border-bottom: 1px solid #eaecf0;
  font-family: Inter;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
`;

// === Section card wrapper (white card, subtle border) ===
export const Section = styled.section`
  background: #ffffff;
  border: 1px solid #eaecf0;
  border-radius: 8px;
`;

// === Static section title bar — no collapse, just a header row ===
export const SectionTitleBar = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  background: #f9fafb;
  padding: 10px 14px;
  border-bottom: 1px solid #eaecf0;
  font-family: Inter;
`;

export const SectionTitle = styled.span`
  font-family: Inter;
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  line-height: 20px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

export const SectionTitleBlue = styled.span`
  font-family: Inter;
  font-size: 14px;
  font-weight: 600;
  color: #3b82f6;
  line-height: 20px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

// === Section body — content area below the title bar ===
// No max-height / overflow here on purpose: the *whole* panel is the scroll
// surface so long lists push the scroll position, not an internal scroll.
export const SectionBody = styled.div`
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

// === Hazard Index top stats — two side-by-side cards ===
export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

export const StatCard = styled.div`
  background: #f9fafb;
  border-radius: 6px;
  padding: 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 84px;
`;

export const StatLabel = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 500;
  color: #475467;
  line-height: 18px;
`;

export const StatValue = styled.span`
  font-family: Inter;
  font-size: 20px;
  font-weight: 700;
  color: ${(p) => (p.$color ? p.$color : "#3b82f6")};
  line-height: 28px;
`;

// === Score by Line row ===
export const LineRow = styled.div`
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr) 110px 50px;
  align-items: center;
  gap: 8px;
  font-family: Inter;
  font-size: 12px;
  line-height: 18px;
`;

export const LineSwatch = styled.span`
  display: block;
  width: 14px;
  height: 4px;
  border-radius: 2px;
  background: ${(p) => p.$color};
`;

export const LineName = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 400;
  color: #1e293b;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
`;

export const LineBarTrack = styled.div`
  position: relative;
  height: 8px;
  border-radius: 4px;
  background: #eaecf0;
  overflow: hidden;
`;

export const LineBarFill = styled.div`
  position: absolute;
  inset: 0 auto 0 0;
  width: ${(p) => p.$pct}%;
  background: ${(p) => p.$color};
  border-radius: 4px;
`;

export const LineScore = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 700;
  color: #3b82f6;
  line-height: 18px;
  text-align: right;
`;

// === Hazard Index Statistics — Min / Average / Max (3-up, so Max stays visible) ===
export const StatsList = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 6px;
`;

export const StatsRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 10px 12px;
  background: #f9fafb;
  border-radius: 6px;
  font-family: Inter;
  min-width: 0;
`;

export const StatsLabel = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 500;
  color: #475467;
  line-height: 16px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
`;

export const StatsValue = styled.span`
  font-family: Inter;
  font-size: 14px;
  font-weight: 700;
  color: #3b82f6;
  line-height: 20px;
`;

// === Station Profile (shown after clicking a rail stop) ===
export const StationProfileHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
`;

export const StationProfileName = styled.span`
  font-family: Inter;
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
  line-height: 20px;
`;

// Per-level badge palette — soft diverging tints (warm = high, cool = low).
// Keys match the 5-level bucket names (`very_high` … `very_low`) every
// analysis page uses. Kept next to the styled
// definition so the badge colour always tracks the level name (no
// separate source-of-truth to drift). Tints are 10–12% alpha so the
// badge reads as a soft chip, not a solid block.
const LEVEL_BG = {
  very_high: "#fbe5d6",
  high: "#fde2dd",
  medium: "#fde6d4",
  low: "#dceaf6",
  very_low: "#cfe1f0",
};
const LEVEL_TEXT = {
  very_high: "#993404",
  high: "#d7301f",
  medium: "#b45309",
  low: "#1d6aa6",
  very_low: "#21618b",
};

// HazardBadge reads `$level` and renders the matching chip colour. The
// palette above is shared across pages — the exposure page (which reads
// `exposure_level`) and this page (which reads `integrated_level`) get the
// same level-name → tint mapping so the visual language stays consistent.
// All five keys are present, so the badge colours correctly whichever of
// very_high / high / medium / low / very_low the BE returns. Falls back to
// the original hazard-red when `$level` is missing so a level-less badge
// still renders, just without semantic colour.
export const HazardBadge = styled.span`
  display: inline-block;
  padding: 2px 8px;
  border-radius: 10px;
  background: ${(p) => LEVEL_BG[p.$level] ?? "#fee4e2"};
  color: ${(p) => LEVEL_TEXT[p.$level] ?? "#b42318"};
  font-family: Inter;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  text-transform: uppercase;
`;

export const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  opacity: ${(p) => (p.$loading ? 0.45 : 1)};
  transition: opacity 120ms ease;
`;

// === Station Profile — fetch feedback ===
// /haz/station_profile is the slowest request on the page (the BE handles one
// request at a time), so the section has to say it is working instead of
// silently leaving the previously clicked stop on screen. `$loading` dims the
// value grid rather than unmounting it, so the section never changes height
// and the panel doesn't jump while the user is clicking around the map.
export const ProfileLoadingChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  border-radius: 10px;
  background: #eff4ff;
  color: #3b82f6;
  font-family: Inter;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  white-space: nowrap;
`;

const profileSpin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const ProfileSpinner = styled.span`
  width: 10px;
  height: 10px;
  border: 2px solid #bfd3fb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: ${profileSpin} 700ms linear infinite;
`;

export const ProfileItem = styled.div`
  background: #f9fafb;
  border-radius: 6px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const ProfileLabel = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 500;
  color: #6b7280;
  line-height: 16px;
`;

export const ProfileValue = styled.span`
  font-family: Inter;
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
  line-height: 18px;
`;

// === Station Profile — value suffix ===
// Trailing part of a value — e.g. the "(BUKIT NANAS)" after the population
// number. Same line, lighter weight and colour so the number stays dominant.
export const ProfileValueMuted = styled.span`
  font-weight: 500;
  color: #6b7280;
`;

// === Empty / placeholder copy ===
export const EmptyText = styled.p`
  font-family: Inter;
  font-size: 12px;
  color: #6b7280;
  margin: 0;
  padding: 4px 0;
`;

// === Annual Weather Criteria — 3 vertical bar stats ===
// Each metric gets a track + fill (proportional to the group max), a big number
// underneath, and a label. Heights in the screenshot: track 90px, fill ~70% of max.
export const WeatherGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  align-items: end;
`;

export const WeatherCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 4px;
`;

export const WeatherBarTrack = styled.div`
  position: relative;
  width: 32px;
  height: 90px;
  border-radius: 4px;
  background: #f2f4f7;
  overflow: hidden;
`;

export const WeatherBarFill = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${(p) => (typeof p.$pct === "number" ? `${p.$pct}%` : "0%")};
  background: ${(p) => p.$color};
  border-radius: 4px 4px 0 0;
`;

export const WeatherValue = styled.span`
  font-family: Inter;
  font-size: 15px;
  font-weight: 700;
  color: #1e293b;
  line-height: 20px;
  text-align: center;
`;

export const WeatherLabel = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 500;
  color: #475467;
  line-height: 16px;
  text-align: center;
`;

// === Very high headline banner ===
export const VeryHighBanner = styled.div`
  background: #fee4e2;
  color: #b42318;
  font-family: Inter;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  padding: 8px 12px;
  border-radius: 6px;
  text-align: center;

  strong {
    font-weight: 700;
  }
`;

// === Per-line breakdown list ===
export const BreakdownList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const BreakdownRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  background: #f9fafb;
  border-radius: 6px;
  font-family: Inter;
`;

export const BreakdownName = styled.span`
  color: #1e293b;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
`;

export const BreakdownCount = styled.span`
  color: #6b7280;
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  white-space: nowrap;
`;

// === Highest + lowest station block ===
// Side-by-side grid (Highest | Lowest). Each row is a real <button> so the
// click-to-fly feature has clear keyboard / a11y semantics + a hover state
// that signals interactivity without looking like a primary CTA.
export const ExtremesSection = styled.div`
  display: grid;
  /* minmax(0, 1fr) rather than plain 1fr: a bare 1fr is minmax(auto, 1fr),
     and the auto floor is the card's min-content width. With the value text
     unbreakable that floor was wider than the column, so the cards overflowed
     the panel and got clipped. The explicit 0 floor lets them shrink. */
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 8px;
  border-top: 1px solid #eaecf0;
  padding-top: 10px;
  margin-top: 2px;
`;

export const ExtremeRow = styled.button`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  background: #ffffff;
  border: 1px solid #eaecf0;
  border-radius: 6px;
  text-align: left;
  font-family: Inter;
  cursor: pointer;
  /* Grid items default to min-width: auto, which would let the card refuse to
     shrink below its content. Needed for the minmax(0, 1fr) floor to bite. */
  min-width: 0;
  transition:
    background 120ms ease,
    border-color 120ms ease;

  &:hover,
  &:focus-visible {
    background: #f2f4f7;
    border-color: #d0d5dd;
    outline: none;
  }
`;

export const ExtremeLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: Inter;
  font-size: 10px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  line-height: 14px;
`;

export const ExtremeValue = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 500;
  color: #1e293b;
  line-height: 18px;
  /* Wraps rather than ellipsising. A stop name + line name + score doesn't fit
     a half-width card on one line, and truncating would hide the score — the
     one number the card exists to show. break-word keeps a pathological single
     long token from overflowing instead. */
  white-space: normal;
  overflow-wrap: break-word;
  min-width: 0;

  strong {
    color: #3b82f6;
    font-weight: 700;
  }
`;

// The "(MRT Kajang Line)" part of an extreme card. Held on one line so the
// wrap point lands *before* the parenthetical ("PHILEO DAMANSARA" /
// "(MRT Kajang Line) — 0.200") instead of splitting it across two lines.
export const ExtremeLineName = styled.span`
  white-space: nowrap;
`;

// === Top 5 tabs (Station / Line) ===
// Two-tab segmented switch sitting above the Top 5 table. Active tab gets a
// blue accent underline + bolder text. Width is fluid (`flex: 1` per tab) so
// both tabs split the available row evenly regardless of panel width.
export const Tabs = styled.div`
  display: flex;
  gap: 4px;
  border-bottom: 1px solid #eaecf0;
  margin-bottom: 4px;
`;

export const Tab = styled.button`
  flex: 1;
  background: transparent;
  border: none;
  padding: 8px 12px;
  font-family: Inter;
  font-size: 12px;
  font-weight: ${(p) => (p.$active ? 700 : 500)};
  color: ${(p) => (p.$active ? "#3b82f6" : "#6b7280")};
  cursor: pointer;
  border-bottom: 2px solid ${(p) => (p.$active ? "#3b82f6" : "transparent")};
  margin-bottom: -1px;
  transition:
    color 120ms ease,
    border-color 120ms ease;

  &:hover {
    color: ${(p) => (p.$active ? "#3b82f6" : "#1e293b")};
  }
`;

// === Top 5 compact table (panel-scoped, lighter than the legacy CriteriaTable) ===
// 100% width with collapsed borders so the row dividers sit flush. Header gets
// the same muted uppercase treatment as `StatsLabel` so the table reads as
// "tabular meta" not "spreadsheet". Rows pad tight (8px) so 5 fits comfortably.
export const PanelTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: Inter;
  table-layout: fixed;
`;

export const PanelTh = styled.th`
  font-family: Inter;
  font-size: 11px;
  font-weight: 600;
  color: #475467;
  line-height: 14px;
  text-align: left;
  padding: 8px 8px;
  background: #f9fafb;
  border-bottom: 1px solid #eaecf0;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  white-space: nowrap;
`;

export const PanelTd = styled.td`
  font-family: Inter;
  font-size: 12px;
  font-weight: 400;
  color: #1e293b;
  line-height: 18px;
  padding: 8px 8px;
  border-bottom: 1px solid #f2f4f7;
  vertical-align: middle;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PanelTableRank = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  line-height: 18px;
`;

export const PanelTableValue = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 700;
  color: #b42318;
  line-height: 18px;
  text-align: right;
  display: block;
`;

// Cell that ellipsises overflow. Used for Name + Station columns where the
// line name (e.g. "LRT Kelana Jaya Line") can outgrow the column.
export const EllipsisCell = styled.span`
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

// === Clickable table row — used by Top 5 station rows so a click flies the
// map to that stop (same handler as Highest/Lowest). Background is applied
// to the descendant <td>s because tr itself doesn't paint — PanelTd is
// transparent so the row's hover colour shows through. Keyboard a11y is
// handled at the call site via tabIndex / role / onKeyDown. ===
export const ClickableRow = styled.tr`
  cursor: pointer;

  &:hover td,
  &:focus-visible td {
    background: #f9fafb;
  }
`;

// === 5-level legend rendered inside the Hazard Score Levels tooltip ===
// Compact variant of LevelRow — denser type, no dividers, swatch half the size.
// Width is fixed (280px) so the tooltip popup doesn't reflow when the panel
// resizes. JSX in tooltip title is supported by MUI Tooltip.
export const TooltipLegendContainer = styled.div`
  width: 280px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: Inter;
`;

export const TooltipLegendIntro = styled.p`
  margin: 0;
  font-size: 11px;
  font-weight: 400;
  color: #475467;
  line-height: 15px;
`;

// Tooltip heading — bold title at the top of the 5-level legend tooltip
// (e.g. "Exposure Index Level"). Sits above the level rows so the tooltip
// reads like a mini dropdown legend.
export const TooltipLegendTitle = styled.p`
  margin: 0;
  font-family: Inter;
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
  line-height: 18px;
`;

export const TooltipLegend = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const TooltipLegendRow = styled.div`
  display: grid;
  grid-template-columns: 4px 1fr;
  gap: 8px;
  align-items: stretch;
  padding: 3px 0;
  border-top: 1px dashed #eaecf0;

  &:first-child {
    border-top: none;
    padding-top: 0;
  }
`;

export const TooltipLegendSwatch = styled.span`
  display: block;
  width: 4px;
  min-height: 22px;
  border-radius: 1px;
  background: ${(p) => p.$color};
`;

export const TooltipLegendBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
`;

export const TooltipLegendNameRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 6px;
`;

export const TooltipLegendNameText = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 600;
  color: #1e293b;
  line-height: 16px;
`;

export const TooltipLegendRange = styled.span`
  font-family: Inter;
  font-size: 10px;
  font-weight: 500;
  color: #6b7280;
  line-height: 14px;
  text-align: right;
  white-space: nowrap;
`;

export const TooltipLegendDesc = styled.span`
  font-family: Inter;
  font-size: 10px;
  font-weight: 400;
  color: #6b7280;
  line-height: 14px;
`;

// === Intro list (kept for backward compat / future reuse) ===
export const IntroText = styled.p`
  margin: 0 0 8px 0;
`;

export const IntroList = styled.ol`
  margin: 0 0 16px 0;
  padding-left: 20px;
`;

export const IntroSubList = styled.ol`
  margin: 4px 0 8px 0;
  padding-left: 20px;
  list-style-type: lower-alpha;
`;

export const WeightsText = styled.p`
  margin: 0 0 16px 0;
`;

export const CriteriaTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #ddd;
`;

export const TableHeaderCell = styled.th`
  text-align: left;
  border: 1px solid #ddd;
  padding: 12px;
`;

export const TableBodyCell = styled.td`
  border: 1px solid #ddd;
  padding: 12px;
  vertical-align: top;
`;

// === Map Layers section ===
// A toggleable list of map overlays shown at the top of FloodRiskInfoPanel.
// Each row holds an MUI Switch on the left, a label, and an optional
// gradient swatch that previews the layer's colour ramp. The swatch is a
// small inline span with a `linear-gradient(to right, ...)` background —
// no extra component needed.
export const LayerRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 0;
  font-family: Inter;

  &:not(:last-child) {
    border-bottom: 1px solid #f2f4f7;
  }
`;

export const LayerLabelGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`;

export const LayerLabel = styled.span`
  font-family: Inter;
  font-size: 13px;
  font-weight: 500;
  color: #1e293b;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const LayerSwatch = styled.span`
  display: block;
  width: 80px;
  height: 8px;
  border-radius: 4px;
  border: 1px solid #eaecf0;
  background: ${(p) => p.$gradient};
  flex-shrink: 0;
`;

// === Annual Ridership by Line — per-line bar chart ===
// Same layout as Annual Weather Criteria (track + bottom-anchored coloured
// fill + value + code per cell) but with bigger bars (180px tall vs 90px) to
// match the reference layout, where ridership is the centerpiece. Fill colour
// comes from $color (RAIL_ROUTE_COLORS keyed via the same idToName lookup used
// elsewhere) so the chart stays in sync with the rail network colours on the
// map. Bar height is normalised to the max across lines so the busiest line is
// always full and the rest scale proportionally.
export const RidershipHeading = styled.p`
  margin: 0;
  font-family: Inter;
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
  line-height: 20px;
`;

export const RidershipGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
  align-items: end;
`;

export const RidershipCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 4px;
`;

// $trackColor is a pale wash of the line's own colour (the panel appends an
// alpha byte to the RAIL_ROUTE_COLORS hex) rather than a neutral grey, so the
// unfilled remainder of the bar reads as part of the same line. Falls back to
// the old grey when no tint is supplied.
export const RidershipBarTrack = styled.div`
  position: relative;
  width: 40px;
  height: 180px;
  border-radius: 4px;
  background: ${(p) => p.$trackColor ?? "#f2f4f7"};
  overflow: hidden;
`;

export const RidershipBarFill = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${(p) => (typeof p.$pct === "number" ? `${p.$pct}%` : "0%")};
  background: ${(p) => p.$color};
  border-radius: 4px 4px 0 0;
`;

export const RidershipValue = styled.span`
  font-family: Inter;
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  line-height: 22px;
  text-align: center;
`;

export const RidershipCode = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 500;
  color: #475467;
  line-height: 14px;
  text-align: center;
`;

// Legend row below the chart — 3-column grid (3×2 fits 6 lines cleanly),
// each item is a colour swatch + the line's full name. Same colour the
// bar fill uses so the chart is self-documenting without a colour key.
export const RidershipLegend = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px 12px;
  margin-top: 4px;
`;

export const RidershipLegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
`;

export const RidershipLegendSwatch = styled.span`
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  background: ${(p) => p.$color};
  flex-shrink: 0;
`;

export const RidershipLegendName = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 500;
  color: #475467;
  line-height: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
`;

// Italic descriptor under the legend.
export const RidershipNote = styled.p`
  margin: 4px 0 0 0;
  font-family: Inter;
  font-size: 11px;
  font-weight: 400;
  font-style: italic;
  color: #6b7280;
  line-height: 14px;
`;
