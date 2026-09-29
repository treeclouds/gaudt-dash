// components/elements.js

import styled from "styled-components";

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

// === Top 5 stations row ===
export const StationRow = styled.div`
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr) 56px;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: #f9fafb;
  border-radius: 6px;
  font-family: Inter;
`;

export const StationRank = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  line-height: 18px;
`;

export const StationInfo = styled.span`
  font-family: Inter;
  font-size: 12px;
  line-height: 18px;
  color: #1e293b;
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
`;

export const StationName = styled.span`
  font-weight: 600;
  color: #1e293b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const StationLine = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 400;
  color: #6b7280;
  line-height: 16px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const StationScore = styled.span`
  font-family: Inter;
  font-size: 12px;
  font-weight: 700;
  color: #b42318;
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

export const HazardBadge = styled.span`
  display: inline-block;
  padding: 2px 8px;
  border-radius: 10px;
  background: #fee4e2;
  color: #b42318;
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

// === Hazard Score Levels — 5-level legend rows ===
// Each row: vertical colour bar on the left + name/range/description on the right.
export const LevelRow = styled.div`
  display: grid;
  grid-template-columns: 4px 1fr;
  gap: 12px;
  align-items: stretch;
  font-family: Inter;
  padding: 6px 0;
  &:not(:last-child) {
    border-bottom: 1px dashed #eaecf0;
  }
`;

export const LevelSwatch = styled.span`
  display: block;
  width: 4px;
  min-height: 36px;
  border-radius: 2px;
  background: ${(p) => p.$color};
`;

export const LevelInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const LevelNameRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
`;

export const LevelName = styled.span`
  font-family: Inter;
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
  line-height: 18px;
`;

export const LevelRange = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 500;
  color: #6b7280;
  line-height: 16px;
  text-align: right;
  white-space: nowrap;
`;

export const LevelDesc = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 400;
  color: #6b7280;
  line-height: 16px;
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
export const ExtremesSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid #eaecf0;
  padding-top: 10px;
  margin-top: 2px;
`;

export const ExtremeRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const ExtremeLabel = styled.span`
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
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  strong {
    color: #3b82f6;
    font-weight: 700;
  }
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
