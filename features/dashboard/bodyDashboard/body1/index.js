import React from 'react'
import { ContentB } from './contentB'
import { ContentA } from './contentA'

export const Body1 = (props) => {
  return (
    < >{props.user=='B'?<ContentB/>:<ContentA/>}</>
  )
}
