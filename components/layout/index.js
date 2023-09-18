import { Body } from "../body"
import { Navbar } from "../navbar"

const Layout = (props) => {
  const { children, page , title } = props
  return (
    <div style={{ minWidth: "1280px", minHeight: "720px" }}>
      <Navbar title={title}/>
      <div>
        {children}
      </div>
      
    </div>
  )
}

export default Layout
