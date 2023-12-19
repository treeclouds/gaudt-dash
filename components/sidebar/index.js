import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Drawer } from '@mui/material';
import styles from "./sidebar.module.css";
import Link from 'next/link'
export const Sidebar = ({ sidebarState, setSidebarState }) => {
  const drawerWidth = 320;

  return (
    <div className={styles.sidebarWrapper}>
      <Drawer
        className={styles.sidebarBox}
        anchor="left"
        open={sidebarState}
        onClose={false}
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { rowGap: "2.75rem", boxSizing: 'border-box', width: drawerWidth, padding: "1rem 1.25rem", scrollbarWidth:"none" },
          '& .MuiDrawer-paper::-webkit-scrollbar': { display:"none" },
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
              <Link href="/accessibility/route-planner">Route Planner</Link>
            </div>
            <div>
              <img src="" alt="" />
              <Link href="/accessibility/accessibility">Accessibility</Link>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>ECONOMY</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img src="" alt="" />
              <Link href="/tcnf?user=A">Traffic Congestion & Forecasting</Link>
            </div>
            <div>
              <img src="" alt="" />
              <Link href="/affordability">Affordability</Link>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>INFRASTUCTURE</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img src="" alt="" />
              <Link href="#">Multimodal Scoring</Link>
            </div>
            <div>
              <img src="" alt="" />
              <Link href="/environment">Environmental Impact</Link>
            </div>
            <div>
              <img src="" alt="" />
              <Link href="#">Transport Deman & Capacity</Link>
            </div>
          </div>
        </div>
        <div className={styles.sidebarItemWrapper}>
          <h2>People</h2>
          <div className={styles.sidebarLinkWrapper}>
            <div>
              <img src="" alt="" />
              <Link href="/peoplemovement">People Movement</Link>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  )
}
