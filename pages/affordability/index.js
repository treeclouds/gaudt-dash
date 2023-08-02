import { useState } from "react";
import Image from "next/image";
import { Navbar } from "../../components/navbar";
import NavItem from "../../components/navitem";
import styles from "./affordability.module.css";
import TransportationCost from "../../features/affordability/transportationCost";
import HousingCost from "../../features/affordability/housingCost";
import AffordabilityCost from "../../features/affordability/affordabilityCost";

// TODO: Translation
const menuList = ["Housing Cost", "Transportation Cost", "Affordability Cost"];

const Affordability = () => {
  
  const imageList = [
    "/icons/affordability/housingCost.svg",
    "/icons/affordability/transportation.svg",
    "/icons/affordability/affordability.svg",
  ];

  const imageListActive = [
    "/icons/affordability/housingCostActive.svg",
    "/icons/affordability/transportationActive.svg",
    "/icons/affordability/affordabilityActive.svg",
  ];

  const [pos, setPos] = useState(1);
  return (
    <div style={{ minWidth: "1280px", minHeight: "720px" }}>
      <Navbar title="Affordability" />
      <div className={`${styles.container}`}>
        <div className="d-flex border-bottom" style={{ height: "60px" }}>
          <div className={`${styles.navBox}`}>
            {menuList.map((item, index) => (
              <div
                className={`${styles.navItem}`}
                key={index}
                onClick={() => setPos(index)}
              >
                {index === pos ? (
                  <NavItem
                    item={item}
                    icon={imageListActive[index]}
                    active={true}
                  />
                ) : (
                  <NavItem item={item} icon={imageList[index]} active={false} />
                )}
              </div>
            ))}
          </div>
          <div className={`${styles.rightContent}`}>
            <div className={`${styles.btnIcon}`}>
              <Image
                alt={"/icons/affordability/rightNavbar.svg"}
                src={"/icons/affordability/rightNavbar.svg"}
                width={24}
                height={24}
              />
            </div>
            <div className={`${styles.btn}`}>Insight</div>
          </div>
        </div>

      </div>
      {pos === 0 ? <HousingCost/> : pos === 1 ? <TransportationCost /> : <AffordabilityCost />}
    </div>
  );
};

export default Affordability;
