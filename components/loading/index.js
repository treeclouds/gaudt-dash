import React from 'react'
import ReactLoading from 'react-loading';
import {Wrapper} from './element'
const Loading = () => {
  let types = ["balls", "bars", "bubbles", "cubes", "cylon", "spin", "spinningBubbles", "spokes"];
  return (
    <Wrapper>
      <ReactLoading type={types[1]} color={"#625ADF"} height={200} width={200} />
    </Wrapper>
  )
}

export default Loading