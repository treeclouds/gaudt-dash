import styled from 'styled-components'

export const TableWrapper = styled.div`
position: relative;
.drag-warning{
    display: flex;
    flex-direction:row;
    align-items:center;

    gap: 1rem;
    position: absolute ;
    top: 60px;
    right: 150px ;
    border: 1px solid;
    border-radius: 10px;
    padding: 1% 2%;
    background-color: white;
    z-index:999 ;
}

`

export const LoadingWrapper=styled.div`
display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh; 
  position: relative;


`