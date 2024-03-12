import Select from "@mui/material/Select";
import styled from "styled-components"

export const Container = styled.div`
  width: 100%;
  align-items: flex-start;
`
export const FilterComponent = styled.div`
  width: 100%;
  align-items: flex-start;
  border-bottom: 1px solid var(--gray-300, #d0d5dd);
  background: var(--base-white, #fff);
`
export const Filter = styled.div`
  display: flex;
  width: 25%;
  padding: 16px 16px;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`

export const Body = styled.div`
  flex-shrink: 0;
`

export const Content = styled.div`
  padding: 20px 24px;
  gap: 4px;
`

export const DistributionContent = styled.div`
  padding: 20px 24px;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`

export const Header = styled.div`
  display: flex;
  width: 320px;
  align-items: center;
  gap: 10px;
`

export const ChartsContainer = styled.div`
  display: grid;
  grid-template-columns: 55% 45%;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  padding-left: 2%;
  width: 99%;
`

export const PesonaContainer = styled.div`
  column-gap: 1rem;
  border: 1px solid #d0d5dd;
  align-items: center;
  padding: 15px;
  border-radius: 10px;
  width: 100%;
  margin-top: 20px;
`

export const Divider = styled.div`
  height: 8px;
  width: 100%;
  background: var(--gray-200, #e4e7ec);
`
export const StyledSelect = styled(Select)`
  border-radius: 8px;
  font-size: 14px;
  border: 1px solid #e4e7ec;
`;

export const CustomTimeWrapper = styled.div`
  padding: 0 10%;
`;