import styled from 'styled-components'

export const ChipWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  row-gap:1rem;
  .chipset-style{
    padding: 8% 8%;
    border-radius: 5px;
  }
  .addingChip-icon{
    padding: 8% 8%;
    border-radius: 5px;
    width:  25px;
    padding-left: 1.5rem ;
    .MuiChip-label .MuiChip-labelMedium .css-6od3lo-MuiChip-label{
      display:none;
    }
  }
`