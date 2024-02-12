import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  align-items: flex-start;
  display: flex;
`;

export const Main = styled.div`
  width: 75%;
`;


export const FilterComponent = styled.div`
  width: 100%;
  height: 80px;
  border-bottom: 1px solid var(--gray-300, #d0d5dd);
  background: var(--base-white, #fff);
`;
export const Filter = styled.div`
  display: flex;
  padding: 12px 16px;

  flex-direction: row;
  align-items: center;
  gap: 10px;
`;

export const Body = styled.div`
  flex-shrink: 0;
`;

export const Content = styled.div`
  padding: 20px 24px;
  gap: 4px;
`;

export const DistributionContent = styled.div`
  padding: 20px 24px;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
`;

export const Header = styled.div`
  display: flex;
  width: 320px;
  align-items: center;
  gap: 10px;
`;

export const ChartsContainer = styled.div`
  display: grid;
  grid-template-columns: 33% 33% 33%;
  column-gap: 1rem;
  border-bottom: 1px solid #d0d5dd;
  align-items: center;
  padding-left: 2%;
  width: 99%;
`;

export const PesonaContainer = styled.div`
  column-gap: 1rem;
  border: 1px solid #d0d5dd;
  align-items: center;
  padding: 15px;
  border-radius: 10px;
  width: 100%;
  margin-top: 20px;
`;

export const Divider = styled.div`
  height: 8px;
  width: 100%;
  background: var(--gray-200, #e4e7ec);
`
export const MapTableDisplay = styled.div`
    display: ${props=> props.hide==="appear"? "grid":"none"} ;


`

export const MultimodalWrapper =styled.div`
  display: grid;
  grid-template-columns: 10% 1fr 1fr;
  align-items:center ;
  padding: 3% 0; 
  & > :last-child {
    text-align: right;
  }
`
export const TitleWrapper = styled.div`
  display: flex;
  flex-direction:row;
  justify-content: space-between ;
  color:#475467;
  font-size: 14px;

  margin-top:-70px ;
  margin-bottom:1rem ;

  border-bottom: 1px solid #D4D4D4 ;

`
