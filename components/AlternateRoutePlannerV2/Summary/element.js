import styled from "styled-components";

export const Wrapper = styled.div`
  position: absolute;
  top: 115px;
  right: 0;
  height: calc(100vh - 116px);
  width: 30vw;
  background-color: white;
  z-index: 101;
  overflow-y: auto;
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e4e7ec; /* Replace with your desired thumb color */
  }

  border-left: 1px solid #d0d5dd;
  border-top: 1px solid #d0d5dd;

  padding: 2% 2%;

  .current-destination {
    display: grid;
    grid-template-columns: 1fr 10% 1fr;
    align-items: flex-start;
    border-radius: 6px;
  }
  .dotted-line {
    border: none;
    border-top: 2px dashed #000; /* Set the color and style of the dots */
  }
`;

export const CO2Wrapper = styled.div`
  display: grid;
  border: 1px solid #d0d5dd;
  padding: 1% 5%;
  border-radius: 6px;
  .icon-label {
    color: #625adf;
    display: grid;
    grid-template-columns: 8% 1fr;
    align-items: center;
    margin-top: 10px;
  }
  .border-dotted {
    border-bottom: 1px dotted #d0d5dd;
  }
  .wrap-summary-title {
    display: flex;
    flex-direction: row;
    gap: 5px;
  }
  .bad-result {
    color: var(--error-500, #f04438);
  }
  .good-result {
    color: var(--success-500, #12b76a);
  }
`;

export const TravelDetailWrapper = styled.div`
  display: grid;
`;
export const WalkingCardWrapper = styled.div`
  display: grid;
  grid-template-columns: 11% 1fr auto;

  margin: 1% 1% -3% 1%;
`;
export const WalkingCardDetailWrapper = styled.div`
  display: grid;
  grid-template-columns: 10% 1fr;
`;
export const TransitCardWrapper = styled.div`
  display: grid;
  grid-template-columns: 10% 1fr;
  margin: 2% 0;
`;

export const EstimateWrapper = styled.div`
  display: grid;
  grid-template-columns: 10% 1fr;
  background-color: #efeefc;
  padding: 16px 10px;
  border-radius: 8px;
  margin-bottom: 5%;
`;

export const SummaryMenu = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 5%;
  border-bottom: 1px solid #475467;

  cursor: pointer;
  .header-summary {
    display: flex;
    flex-direction: row;
    align-items: center; /* Vertically center items */
    justify-content: center; /* Horizontally center items */

    padding: 5% 0;
    text-align: center;
  }
  .summary-detail {
    text-align: center;
  }
  .active {
    border-bottom: 2px solid #625adf;
    color: #625adf;
  }
`;

export const EmptyCO2 = styled.div`
  display: flex;
  align-items: center;
  padding: 5%;
  border-radius: 6px;
  border: 1px dashed var(--warning-600, #dc6803);
  background: var(--warning-25, #fffcf5);
  color: var(--warning-600, #dc6803);
`;

export const DrivingWrapperImage = styled.div`
  text-align: center;
  z-index: 444;
`;

export const TripDetailContainer = styled.div`
  background: transparent; /* Remove white background */
  padding: 0; /* Remove padding dari container */
  margin-left: -0.5rem; /* Geser kiri dikit */
`;

export const TripDetailHeader = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1.25rem;
  padding-left: 0.5rem; /* Align dengan content */
`;

export const TripDetailGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const TripDetailItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem; /* Consistent padding */
  background: #f8fafc;
  border-radius: 12px;
  transition: all 0.2s ease;

  &:hover {
    background: #f1f5f9;
    transform: translateX(2px);
  }
`;

export const TripDetailLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const IconWrapper = styled.div`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) => props.bgColor || "#e0f2fe"};
  border-radius: 10px;
  flex-shrink: 0;

  img {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }
`;

export const Label = styled.span`
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
`;

export const Value = styled.span`
  font-size: 0.9375rem;
  font-weight: 600;
  color: #1e293b;
`;

export const DetailChartWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  max-width: 100%;
  border-radius: 15px;
  padding: 1rem;
  margin-top: 1rem;
  background-color: white;
  border: 1px solid #d0d5dd;

  hr {
    margin: 0.5rem -1rem; /* Extends beyond the wrapper's padding */
  }

  .header {
    display: grid;
    grid-template-columns: 1fr 1fr; /* Ensures equal spacing for POI and Areas */
    align-items: center;
    font-weight: bold;
  }

  .header-right {
    display: flex;
    justify-content: center; /* Centers Area 1 & Area 2 */
    gap: 2rem; /* Space between Area 1 and Area 2 */
  }

  .header-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: normal;
  }

  .red-dot,
  .blue-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }

  .red-dot {
    background-color: red;
  }

  .blue-dot {
    background-color: blue;
  }

  .detail-row {
    display: grid;
    grid-template-columns: 52% 45% 20%; /* Ensures consistent spacing */
    align-items: center;
    gap: 10px; /* Adjust spacing for better alignment */
    border-bottom: 1px dashed #d0d5dd;
    padding: 1% 0;
  }

  .category-label {
    display: grid;
    grid-template-columns: 10% 60% auto;
    align-items: center;
    gap: 1rem;
    font-weight: bold;
    padding: 5px 10px;
    text-align: left;
    white-space: nowrap;
    cursor: pointer;
  }

  .category-value {
    padding: 5px 10px;
    text-align: center;
    white-space: nowrap;
  }

  .dot {
    width: 5px;
    height: 5px;
    background-color: grey;
    border-radius: 50%;
    justify-self: center; /* Ensures the dot is centered */
  }

  .dataA {
    color: red;
  }

  .dataB {
    color: blue;
  }
`;
export const TableContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TableHead = styled.thead`
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
`;

export const TableRow = styled.tr`
  border-bottom: 1px solid #f3f4f6;

  &:last-child {
    border-bottom: none;
  }
`;

export const TableHeader = styled.th`
  padding: 12px 16px;
  text-align: ${(props) => props.$align || "left"};
  font-size: 14px;
  font-weight: 600;
  color: #111827;
`;

export const TableCell = styled.td`
  padding: 16px;
  text-align: ${(props) => props.$align || "left"};
`;

export const RouteLabel = styled.span`
  font-weight: 500;
  color: #111827;
  display: flex;
  justify-content: center;
`;

export const TypeBadge = styled.span`
  display: inline-flex;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 9999px;
  background: ${(props) => props.$bgColor || "#f3f4f6"};
  color: #111827;
`;

export const ValueText = styled.span`
  font-weight: 600;
  color: #111827;
`;

export const DirectionContainer = styled.div`
  margin: 0 auto;
`;

export const DirectionTitle = styled.h2`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #111827;
`;

export const RoutesWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const RouteCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
`;

export const RouteHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 16px;
  cursor: pointer;
  background: ${(props) => props.$bgColor};
  border-left: 4px solid ${(props) => props.$borderColor};
  transition: background 0.2s;

  &:hover {
    opacity: 0.95;
  }
`;

export const RouteHeaderContent = styled.div`
  flex: 1;
`;

export const RouteHeaderTop = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
`;

export const RouteTitle = styled.span`
  font-weight: 600;
  font-size: 16px;
  color: #111827;
`;

export const RouteBadge = styled.span`
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 9999px;
  background: ${(props) => props.$bgColor};
  color: #ffffff;
`;

export const RouteMeta = styled.div`
  font-size: 14px;
  color: #6b7280;
`;

export const DirectionsList = styled.div`
  padding: 0;
`;

export const DirectionItem = styled.div`
  display: flex;
  padding: 16px;
  border-top: ${(props) => (props.$isFirst ? "none" : "1px solid #f3f4f6")};
  border-left: 4px solid ${(props) => props.$borderColor};
`;

export const StepCircle = styled.div`
  min-width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${(props) => props.$bgColor};
  border: 2px solid ${(props) => props.$borderColor};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  color: ${(props) => props.$color};
  margin-right: 12px;
`;

export const DirectionText = styled.div`
  flex: 1;
  font-size: 14px;
  color: #374151;
  line-height: 1.6;
  padding-top: 4px;
`;

export const EmptyRowText = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 13px;
  color: #98a2b3;
`;

