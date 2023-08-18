import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 7% 1fr auto;
  column-gap: 0.7rem;
  margin: 3% 0 0 1%;
  .header{
    text-align:center ;
    border: 2px solid ${props => props.type==="Train" ? ' #f04438' : '#3064B9'};
    border-radius:10px 10px 5px 5px  ;
    align-items: center ;
    display: flex;
    justify-content:center ;
    min-height:2rem ;
  }
`;

export const DetailSteps = styled.div`
  display: grid;
  margin: 0 1% 1% 2%;
  grid-template-columns: 5% 1fr auto;
  column-gap: 1rem;
  align-items: center;

  .background-custom {
    display: flex;
    padding: 5% 5%;
    border: 1.8px solid ${props => props.type==="Train" ? ' #f04438' : '#3064B9'};
    background-color:${props => props.type==="Train" ? ' #f04438' : '#3064B9'};
    height: 100%;
    align-items: flex-end;
    border-radius: 0 0 15px 15px;
  }

  .space-between{
    display:flex;
    flex-direction: column;
    justify-content:space-between ;
    height:4rem ;
  }
`;
