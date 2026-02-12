import React, { useState } from "react";
import { Sidebar } from "../../components/sidebar";
import { Navbar } from "../../components/navbar";

const MobaPage = () => {
  const [stateDrawer, setStateDrawer] = useState({
    mobileView: false,
    drawerOpen: false,
  });

  const drawerOpen = stateDrawer.drawerOpen;
  const handleDrawerOpen = () =>
    setStateDrawer((prevState) => ({ ...prevState, drawerOpen: !drawerOpen }));
  const handleDrawerClose = () =>
    setStateDrawer((prevState) => ({ ...prevState, drawerOpen: false }));

  return (
    <div>
      <Sidebar drawerOpen={drawerOpen} handleDrawerClose={handleDrawerClose} />
      <Navbar title="MobaDAS-production" handleDrawerOpen={handleDrawerOpen} />

      {/* Comment dulu komponen MobaDAS */}
      {/* <MobaDAS /> */}

      <iframe
        src="https://dev.du09sodjyxe27.amplifyapp.com/en/main"
        style={{ width: "100%", height: "100vh", border: "none" }}
        title="MobaDAS Iframe"
      />
    </div>
  );
};

export default MobaPage;
