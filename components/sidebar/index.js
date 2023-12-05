import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Drawer } from '@mui/material';
import styles from "./sidebar.module.css";
import { Transform } from "@mui/icons-material";
export const Sidebar = ({ sidebarState, setSidebarState }) => {
  const drawerWidth = 320;

  return (
    <div className={styles.sidebarWrapper}>
      <Drawer
        anchor="left"
        open={sidebarState}
        onClose={false}
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { rowGap: "2.75rem", boxSizing: 'border-box', width: drawerWidth, padding: "1rem 1.25rem"},
        }}
      > 
        <div style={{ display: "flex", justifyContent:"space-between", alignItems:"center", padding: "0 1.25rem" }}>
          <img src={"/icons/gaudt-black.svg"}/>
          <img src={"/icons/close.svg"} onClick={() => setSidebarState(false)} style={{ width:"20px", height:"20px" }}/>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>SHOWCASE</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img src="" alt="" />
              <a href="/accessibility/route-planner">Route Planner</a>
            </div>
            <div>
              <img src="" alt="" />
              <a href="/accessibility/accessibility">Accessibility</a>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>ECONOMY</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img src="" alt="" />
              <a href="/tcnf?user=A">Traffic Congestion & Forecasting</a>
            </div>
            <div>
              <img src="" alt="" />
              <a href="/affordability">Affordability</a>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>INFRASTUCTURE</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img src="" alt="" />
              <a href="#">Multimodal Scoring</a>
            </div>
            <div>
              <img src="" alt="" />
              <a href="/environment">Environmental Impact</a>
            </div>
            <div>
              <img src="" alt="" />
              <a href="#">Transport Deman & Capacity</a>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>People</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img src="" alt="" />
              <a href="/peoplemovement">People Movement</a>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  )
}
