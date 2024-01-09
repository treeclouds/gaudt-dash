import { useState } from "react"
import { Body } from "../body"
import { Navbar } from "../navbar"
import { Sidebar } from "../sidebar"

const Layout = (props) => {
  const { children, page , title } = props;

  const [stateDrawer, setStateDrawer] = useState({
    mobileView: false,
    drawerOpen: false,
  });

  const drawerOpen = stateDrawer.drawerOpen;

  const handleDrawerOpen = () =>
    setStateDrawer(prevState => ({ ...prevState, drawerOpen: !drawerOpen }));
  const handleDrawerClose = () =>
    setStateDrawer(prevState => ({ ...prevState, drawerOpen: false }));

  return (
    <>
      <div style={{ minHeight: "720px" }}>
        <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose}/>
        <Navbar title={title} handleDrawerOpen={handleDrawerOpen}/>
        <div>
          {children}
        </div>
      </div>
    </>
  )
}

export default Layout
