import styled from "styled-components";
import Switch from "@mui/material/Switch";
import { colors } from "../../global/token";

const Wrapper = styled.div`
  background: #fff;
  border: 1px solid ${colors.borderDefault};
  border-radius: 8px;
  padding: 7px 12px 5px;
  box-shadow: ${colors.panelShadow};
  min-width: 176px;
`;

const Title = styled.div`
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: #6b7280;
  margin-bottom: 4px;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Label = styled.span`
  font-size: 12px;
  line-height: 16px;
  color: ${colors.textDefault};
`;

const DataLayerToggles = ({ layers }) => (
  <Wrapper>
    <Title>Data Layers</Title>
    {layers.map(({ id, label, checked, onChange }) => (
      <Row key={id}>
        <Label>{label}</Label>
        <Switch
          checked={checked}
          onChange={onChange}
          size="small"
          inputProps={{ "aria-label": `Toggle ${label} layer` }}
        />
      </Row>
    ))}
  </Wrapper>
);

export default DataLayerToggles;
