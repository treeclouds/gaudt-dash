import styled from 'styled-components'

export const WrapperBottom = styled.div`
  display: grid;
  grid-template-columns:${props => props.openSummary===undefined ? '81% auto' : '58% auto'};
  padding: 0 1%;
  gap: 1rem;

  width:100% ;
  position: absolute;
  bottom:0;
  z-index: 999;
  align-items: center ;
 

`