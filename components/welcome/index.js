import React from 'react'
import { WelcomeWrapper } from './element'
import { useRouter } from 'next/router'

const WelcomeHeader = ({name, onClick,menu}) => {
  const router = useRouter()

  return (
    <WelcomeWrapper>
      <p className='h48-medium'>Welcome, {name}</p>
      <div className='welcome-button-wrapper'>
        <div className={menu==="demo"?"active":""} onClick={()=>router.push("/home/demo")}>Showcase</div>
        <div className={menu==="explore"?"active":""} onClick={()=>router.push("/home/explore")}>Explore</div>
        <div className={menu==="insight"?"active":""} onClick={()=>router.push("/home/insight")}>Insight</div>
      </div>
    </WelcomeWrapper>
  )
}

export default WelcomeHeader