import React from 'react'
import { ContentB } from './contentB'
import { ContentA } from './contentA'

export const Body1 = (props) => {
  return (
    <div className='border-end' >{props.user=='B'?<ContentB/>:<ContentA/>}</div>
  )
}
