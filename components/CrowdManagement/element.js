import styled from "styled-components";

export const WrapperContainer = styled.div`
  display: flex;
  position: fixed;
  top: 120px;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #f5f5f5;
`;

export const NavigationSidebar = styled.div`
  width: 60px;
  background-color: #2d2b5f;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
  gap: 10px;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
`;

export const NavButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background-color: ${(props) => (props.active ? "#5B4FD6" : "#ffffff")};
  color: ${(props) => (props.active ? "#ffffff" : "#2D2B5F")};
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: ${(props) => (props.active ? "scale(1.1)" : "scale(1.05)")};
    background-color: ${(props) => (props.active ? "#5B4FD6" : "#e8e8e8")};
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const IframeContainer = styled.div`
  flex: 1;
  position: relative;
  overflow: hidden;
`;

export const OverlayBlock = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  width: 60px;
  height: 100%;
  background-color: #eceff1;
  z-index: 999;
  pointer-events: auto;
  cursor: default;
`;

export const StyledIframe = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
`;

export const InfoPanel = styled.div`
  width: 350px;
  background-color: #ffffff;
  padding: 24px;
  overflow-y: auto;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  &::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
`;

export const SectionBadge = styled.div`
  display: inline-block;
  padding: 6px 12px;
  background-color: #e8e6f7;
  color: #5b4fd6;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 16px;
`;

export const InfoTitle = styled.h2`
  margin: 0 0 16px 0;
  color: #2d2b5f;
  font-size: 24px;
  font-weight: bold;
`;

export const InfoDescription = styled.p`
  color: #666;
  line-height: 1.6;
  margin-bottom: 24px;
`;

export const MetricsSection = styled.div`
  margin-top: 24px;
`;

export const MetricsTitle = styled.h3`
  color: #2d2b5f;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
`;

export const MetricsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const MetricItem = styled.li`
  display: flex;
  align-items: flex-start;
  margin-bottom: 12px;

  &::before {
    content: "";
    display: inline-block;
    width: 8px;
    height: 8px;
    background-color: #5b4fd6;
    border-radius: 50%;
    margin-right: 12px;
    margin-top: 6px;
    flex-shrink: 0;
  }
`;

export const MetricText = styled.span`
  color: #555;
  line-height: 1.5;
`;

export const AdditionalInfoBox = styled.div`
  margin-top: 24px;
  padding: 16px;
  background-color: #f9f9f9;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
`;

export const AdditionalInfoText = styled.p`
  margin: 0;
  color: #888;
  font-size: 14px;
  font-style: italic;
`;
