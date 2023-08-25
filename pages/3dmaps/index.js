import { useState } from "react"
import Image from "next/image"
import { Navbar } from "../../components/navbar"
import NavItem from "../../components/navitem"
import styles from "./environment.module.css"
import CarbonEmission from "../../features/trasportDemand/carbonEmission"
// import DailyDatePicker from "../../../../components/daterange/daily"
import DailyDatePicker from "../../components/daterange/daily"

// TODO: Translation
const menuList = ["Trasport Demand"]

const Environment = () => {
  const imageList = ["/icons/environment/carbonEmissionActive.svg"]

  const imageListActive = ["/icons/environment/carbonEmissionActive.svg"]
  const [day, setDay] = useState()
  const [pos, setPos] = useState(0)
  return (
    <div style={{ minWidth: "1280px", minHeight: "720px" }}>
      <Navbar title="Transport Demand and Capacity" />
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
                    icon={imageListActive[pos]}
                    active={true}
                  />
                ) : (
                  <NavItem item={item} icon={imageList[pos]} active={false} />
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
      {pos == 0 ? <CarbonEmission /> : null}
    </div>
  )
}

export default Environment
