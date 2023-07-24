import React, {useState} from "react";
import { WrapperMenu } from "./element";
import Image from "next/image";
import NavItem from "../navitem";

const Menu = ({MenuList, setOpen}) => {
  const [section, setSection] =useState(0)

  return (
    <WrapperMenu className="d-flex border-bottom" style={{ height: "60px" }}>
      <div className={`navBox`}>
        {MenuList?.map((val, index)=>{
          return(
            <div className="navItem" key={index} onClick={()=>setSection(index)}>
              <NavItem item={val.name} icon={val.icon} active={section === index} />
            </div>
          )
        })}
      </div>
      <div className={`rightContent`}>
        <div className={`btnIcon`}>
          <Image
            alt={"/icons/icon-glossary.svg"}
            src={"/icons/icon-glossary.svg"}
            width={34}
            height={34}
            onClick={()=>setOpen(true)}
          />
        </div>
        <div className={`btn`}>Insight</div>
      </div>
    </WrapperMenu>
  );
};

export default Menu;
