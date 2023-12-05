import { useState } from "react"
import { Body } from "../body"
import { Navbar } from "../navbar"
import { Sidebar } from "../sidebar"

const Layout = (props) => {
  const { children, page , title } = props;
  const [ sidebarState, setSidebarState ] = useState(false);

  return (
    <>
      <div style={{ minWidth: "1280px", minHeight: "720px"}}>
        <Sidebar sidebarState={sidebarState} setSidebarState={setSidebarState}/>
        <Navbar title={title} setSidebarState={setSidebarState}/>
        <div>
          {children}
        </div>
        
      </div>
    </>
  )
}

export default Layout
