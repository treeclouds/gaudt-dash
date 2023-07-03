import React from 'react'
import { WelcomeWrapper } from './element'

const WelcomeHeader = ({name, onClick,menu}) => {
  return (
    <WelcomeWrapper>
      <p className='h48-medium'>Welcome, {name}</p>
      <p className='t14-regular'>Jakarta, 2 May 2023 9:00:00 Jakarta Time (UTC/GMT +7 hours)</p>
      <div className='welcome-button-wrapper'>
        <div className={menu==="demo"?"active":""} onClick={()=>onClick("demo")}>Demo</div>
        <div className={menu==="explore"?"active":""} onClick={()=>onClick("explore")}>Explore</div>
        <div className={menu==="insight"?"active":""} onClick={()=>onClick("insight")}>Insight</div>
      </div>
    </WelcomeWrapper>
  )
}

export default WelcomeHeader