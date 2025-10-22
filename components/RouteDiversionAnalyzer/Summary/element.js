import styled from "styled-components";

export const MainWrapper = styled.div`
  position: absolute;
  top: 115px;
  right: 0;
  height: calc(100vh - 56px);
  width: 30vw;
  background-color: white;
  z-index: 101;
  overflow-y: auto;
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #e4e7ec;
  }

  border-left: 1px solid #d0d5dd;
  border-top: 1px solid #d0d5dd;

  padding: 24px;

  .current-destination {
    display: grid;
    grid-template-columns: 1fr 10% 1fr;
    align-items: flex-start;
    border-radius: 6px;
  }
  .dotted-line {
    border: none;
    border-top: 2px dashed #000;
  }
`;

export const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #101828;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eaecf0;
`;

export const ComparisonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const RouteCard = styled.div`
  background-color: #f9fafb;
  border: 1px solid #e4e7ec;
  border-radius: 8px;
  padding: 16px;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background-color: ${(props) => props.color};
  }
`;

export const RouteHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

export const RouteLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const RouteName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #344054;
`;

export const RouteType = styled.span`
  font-size: 12px;
  color: #667085;
  background-color: white;
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid #d0d5dd;
`;

export const ColorIndicator = styled.div`
  width: 8px;
  height: 8px;
  background-color: ${(props) => props.color};
  border-radius: 50%;
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
`;

export const MetricItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MetricLabel = styled.span`
  font-size: 12px;
  color: #667085;
  font-weight: 500;
`;

export const MetricValue = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #101828;
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const MetricIcon = styled.span`
  display: flex;
  align-items: center;
  color: #667085;
  font-size: 16px;
`;

export const RecommendationBox = styled.div`
  background-color: #f9fafb;
  border: 1px solid #e4e7ec;
  border-radius: 8px;
  padding: 16px;
  margin-top: 8px;
`;

export const RecommendationTitle = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: #344054;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const RecommendationItem = styled.div`
  font-size: 13px;
  color: #475467;
  line-height: 1.5;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 6px;

  strong {
    font-weight: 600;
    color: #101828;
  }
`;

export const RecommendationIcon = styled.span`
  flex-shrink: 0;
  margin-top: 2px;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: #98a2b3;
`;

export const EmptyStateText = styled.p`
  font-size: 14px;
  margin-top: 12px;
  text-align: center;
`;

export const Divider = styled.div`
  height: 1px;
  background-color: #eaecf0;
  margin: 20px 0;
`;
