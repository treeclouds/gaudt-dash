import styled, { keyframes } from "styled-components";

export const PanelWrapper = styled.div`
  background: #ffffff;
  border-radius: 6px;
  padding: 14px 16px;
  height: 100%;
  min-height: 0;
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

export const Section = styled.section`
  background: #ffffff;
  border: 1px solid #eaecf0;
  border-radius: 8px;
`;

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

export const SectionBody = styled.div`
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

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

export const StationProfileDistance = styled.span`
  font-size: 11px;
  font-weight: 500;
  color: #9ca3af;
`;

const LEVEL_BG = {
  very_high: "#fce4e4",
  high: "#fde0e0",
  medium: "#fee0d2",
  low: "#fef0d9",
  very_low: "#fef9e3",
};
const LEVEL_TEXT = {
  very_high: "#BD0026",
  high: "#F03B20",
  medium: "#FD8D3C",
  low: "#FEB24C",
  very_low: "#FED976",
};

export const HazardBadge = styled.span`
  display: inline-block;
  padding: 2px 8px;
  border-radius: 10px;
  background: ${(p) => LEVEL_BG[p.$level] ?? "#eff4ff"};
  color: ${(p) => LEVEL_TEXT[p.$level] ?? "#2563eb"};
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

export const EmptyText = styled.p`
  font-family: Inter;
  font-size: 12px;
  color: #6b7280;
  margin: 0;
  padding: 4px 0;
`;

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

export const ExtremesSection = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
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
  white-space: normal;
  overflow-wrap: break-word;
  min-width: 0;

  strong {
    color: #3b82f6;
    font-weight: 700;
  }
`;

export const ExtremeLineName = styled.span`
  white-space: nowrap;
`;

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
  font-weight: ${(p) => (p.$plain ? 400 : 700)};
  color: ${(p) => (p.$plain ? "#1e293b" : "#b42318")};
  line-height: 18px;
  text-align: right;
  display: block;
`;

export const EllipsisCell = styled.span`
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ClickableRow = styled.tr`
  cursor: pointer;

  &:hover td,
  &:focus-visible td {
    background: #f9fafb;
  }
`;

export const TooltipLegendContainer = styled.div`
  width: 280px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: Inter;
`;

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

export const SectionAction = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const ResetButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
  background: #ffffff;
  color: #475467;
  font-family: Inter;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  cursor: pointer;
  transition:
    background 120ms ease,
    border-color 120ms ease;

  &:hover,
  &:focus-visible {
    background: #f2f4f7;
    border-color: #98a2b3;
    outline: none;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

export const TransferHeading = styled.p`
  margin: 0;
  font-family: Inter;
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
  line-height: 20px;
`;

export const TransferGrid = styled.div`
  display: grid;
  grid-template-columns: ${(p) => `repeat(${p.$count ?? 6}, minmax(0, 1fr))`};
  gap: 8px;
  align-items: end;
`;

export const TransferCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 4px;
`;

export const TransferBarTrack = styled.div`
  position: relative;
  width: 40px;
  height: 180px;
  border-radius: 4px;
  background: #f2f4f7;
  overflow: hidden;
`;

export const TransferBarFill = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: ${(p) => (typeof p.$pct === "number" ? `${p.$pct}%` : "0%")};
  background: ${(p) => p.$color};
  border-radius: 4px 4px 0 0;
`;

export const TransferValue = styled.span`
  font-family: Inter;
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
  line-height: 22px;
  text-align: center;
`;

export const TransferCode = styled.span`
  font-family: Inter;
  font-size: 11px;
  font-weight: 500;
  color: #475467;
  line-height: 14px;
  text-align: center;
`;

export const TransferLegend = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px 12px;
  margin-top: 4px;
`;

export const TransferLegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
`;

export const TransferLegendSwatch = styled.span`
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  background: ${(p) => p.$color};
  flex-shrink: 0;
`;

export const TransferLegendName = styled.span`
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

export const TransferNote = styled.p`
  margin: 4px 0 0 0;
  font-family: Inter;
  font-size: 11px;
  font-weight: 400;
  font-style: italic;
  color: #6b7280;
  line-height: 14px;
`;
