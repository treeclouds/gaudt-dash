import { useState } from "react"
import Image from "next/image"
import { Navbar } from "../../components/navbar"
import NavItem from "../../components/navitem"
import styles from "./environment.module.css"
import CarbonEmission from "../../features/environment/carbonEmission"
import { GlossaryComponent } from "../../components"
import { useRouter } from 'next/router'
import Head from "next/head";

// TODO: Translation
const menuList = ["Carbon Emission"]

const Environment = () => {
  const router = useRouter()

  const imageList = ["/icons/environment/carbonEmissionActive.svg"]

  const imageListActive = ["/icons/environment/carbonEmissionActive.svg"]

  const [pos, setPos] = useState(0)
  const [open, setOpen]= useState(false)
  return (
    <div style={{ minWidth: "1280px", minHeight: "720px" }}>
      {open ? <GlossaryComponent mode="env" title="Environmental Impact" setOpen={setOpen}/>:null}
      <Head>
        <title>Environmental Impact</title>
      </Head>
      <Navbar title="Environmental Impact" />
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
            <div className={`${styles.btnIcon}`} onClick={()=> setOpen(true)}>
              <Image
                alt={"/icons/affordability/rightNavbar.svg"}
                src={"/icons/affordability/rightNavbar.svg"}
                width={24}
                height={24}
              />
            </div>
            <div className={`${styles.btn}`} onClick={() => router.push("/home/insight")}>Insight</div>

          </div>
        </div>
        {pos == 0 ? <CarbonEmission /> : null}
      </div>
    </div>
  )
}

export default Environment
