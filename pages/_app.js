import { useEffect } from "react"
import "../styles/globals.css"
import "bootstrap/dist/css/bootstrap.min.css"
import { RecoilRoot } from "recoil"

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js")
  }, [])
  return (
    <RecoilRoot>
      <Component {...pageProps} />
    </RecoilRoot>
  )
}

export default MyApp
