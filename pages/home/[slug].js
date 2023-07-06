import React from 'react'
import { useRouter } from 'next/router'

const Home  = () => {
  const router = useRouter()

  console.log(router)
  return (
    <div>Home {router.query.slug}</div>
  )
}

export default Home 