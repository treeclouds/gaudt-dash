import styled from "styled-components";

export const MapCard = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
`;

export const MapCardTitle = styled.h3`
  color: #1e293b;
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  padding: 1rem 1.25rem 0;
`;

export const MapArea = styled.div`
  flex: 1;
  min-height: 0;
  position: relative;
`;

/* The map is 100vw wide and the report sidebar (when collapsed) is fixed on
   top of its right edge at 25vw / min 300px. The legend sits to the left of
   that visible area. When the sidebar is expanded the legend is not rendered
   at all (see FlowReportMap), so this offset only needs to clear the
   collapsed width. */
export const MapLegend = styled.div`
  position: absolute;
  bottom: 0.75rem;
  right: calc(max(25vw, 300px) + 0.75rem);
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.3125rem;
  width: max-content;
  max-width: 11rem;
  padding: 0.5rem 0.625rem;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 0.375rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  pointer-events: none;
`;

/* "Risk Profile" heading + the info icon that opens the classification
   rules tooltip. */
export const LegendTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3125rem;
  /* The legend is pointer-events:none so it never blocks map dragging.
     This row opts back in so the info icon can be hovered. */
  pointer-events: auto;
`;

/* The legend itself is pointer-events:none so it never blocks map dragging.
   The title row opts back in so the info icon can be hovered. */
export const LegendInfoIcon = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 0.875rem;
  height: 0.875rem;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #94a3b8;
  cursor: help;
  transition: color 0.15s ease, background 0.15s ease;

  &:hover,
  &:focus-visible {
    color: #1e293b;
    background: #e2e8f0;
  }

  & > svg {
    font-size: 0.9375rem;
  }
`;

/* Numbered classification rules inside the tooltip. */
export const LegendTooltipContent = styled.ol`
  margin: 0;
  padding-left: 1.125rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  & > li {
    line-height: 1.35;
  }

  & > li > strong {
    font-weight: 600;
  }
`;

/* Modifier note pinned below the rule list. */
export const LegendTooltipNote = styled.p`
  margin: 0.5rem 0 0;
  padding-top: 0.375rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.6875rem;
  line-height: 1.35;
  opacity: 0.8;
`;

export const LegendTitle = styled.div`
  font-size: 0.6875rem;
  font-weight: 600;
  color: #1e293b;
  letter-spacing: -0.01em;
  margin-bottom: 0.0625rem;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4375rem;
  font-size: 0.6875rem;
  font-weight: 400;
  color: #475569;
  line-height: 1.3;
`;

/* The label is a separate flex child so it can shrink below its content
   width and wrap instead of overflowing the legend box. */
export const LegendItemLabel = styled.span`
  min-width: 0;
  overflow-wrap: break-word;
`;

/* Pattern rows: a short label next to a swatch, both on one line. */
export const LegendPatternItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4375rem;
  font-size: 0.6875rem;
  font-weight: 400;
  color: #475569;
  white-space: nowrap;
`;

export const LegendSwatch = styled.span`
  width: 1rem;
  height: 0.25rem;
  border-radius: 1px;
  flex-shrink: 0;
  border: 1px solid rgba(15, 23, 42, 0.12);
`;

export const LegendDivider = styled.div`
  height: 1px;
  margin: 0.25rem 0 0.125rem;
  background: #e2e8f0;
`;

export const LegendSubTitle = styled.div`
  font-size: 0.625rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.0625rem;
`;

/* Pattern swatch: "Sustained" is one uninterrupted block, "Scattered" is the
   same block broken into visible dashes.

   The dash gaps must be an OPAQUE white, not `transparent`: the element also
   carries a solid `background-color`, and a transparent gap would let that
   solid colour show through, making the dashed swatch look identical to the
   solid one. An opaque gap punches a real hole in the bar. */
export const LegendDashSwatch = styled.span`
  width: 1.5rem;
  height: 0.375rem;
  flex-shrink: 0;
  border-radius: 2px;
  background-color: #64748b;
  ${({ $dashed }) =>
    $dashed
      ? `background-image: repeating-linear-gradient(
           to right,
           #64748b 0 4px,
           #ffffff 4px 8px
         );`
      : ""}
`;

export const MapLoadingBadge = styled.div`
  position: absolute;
  /* The "Select Road Name" dropdown is overlaid on the map at top:205px /
     left:35px, and the zoom / fullscreen controls sit in the bottom-left
     corner. Offset the badge to the right of those controls so neither can
     cover it. */
  bottom: 0.75rem;
  left: 3.75rem;
  z-index: 2;
  padding: 0.375rem 0.625rem;
  background: rgba(255, 255, 255, 0.94);
  border-radius: 0.375rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
  font-size: 0.6875rem;
  font-weight: 500;
  color: #334155;
`;

export const MapPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f4f8;
  color: #94a3b8;
  font-size: 1.5rem;
  font-weight: 600;
`;
