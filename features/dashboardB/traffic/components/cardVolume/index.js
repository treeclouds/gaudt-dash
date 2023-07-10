import Image from "next/image"
import styles from "./cardVolume.module.css"
import { CardFooter } from "../cardFooter"

export const CardVolume = ({ data }) => {
  console.log("tes", data)
  return (
    <div className="d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder">
      <div className={`${styles.card}`}>
        <div className={`${styles.mainContent}`}>
          <div className={`${styles.header}`}>
            <div className={`${styles.title}`}>V/C Ratio</div>
            <div className={`${styles.content}`}>
              <div className={`${styles.valueCard}`}>
                <div className={`${styles.value}`}>
                  {data[0] ? data[0]["v/c ratio"].value : 0}%
                </div>
                <div className={`${styles.param}`}>
                  <div className={`${styles.paramValue}`}>
                    <div className={`${styles.number}`}>+40</div>
                    <div className={` mx-1`}>
                      <Image
                        alt={"/icons/upred.svg"}
                        src={"/icons/upred.svg"}
                        width={8}
                        height={8}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className={`${styles.desc}`}>
                V/C Ratio ideal is less than 0,85
              </div>
            </div>
          </div>
          <div className={`${styles.divider}`} />

          <div className={`${styles.footer}`}>
            <CardFooter
              data={{
                title: "Total Volume Vehicle",
                value: `${data[0] ? data[0]["vol"].value : 0} M`,
                icon: "/icons/rectangleicgreen.svg",
                color: "#12B76A",
              }}
            />
            <CardFooter
              data={{
                title: "Total Volume Inbound",
                value: `${data[0] ? data[0]["vol"].value : 0} M`,
                icon: "/icons/rectangleicgreen.svg",
                color: "#88C654",
              }}
            />
            <CardFooter
              data={{
                title: "Total Volume Outbond",
                value: `${data[0] ? data[0]["vol"].value : 0} M`,
                icon: "/icons/rectangleicgreen.svg",
                color: "#B4DA97",
              }}
            />
            <CardFooter
              data={{
                title: "Maximum Road Capacity",
                value: `${data[0] ? data[0]["vol"].value : 0}%`,
                icon: "/icons/rectangleicyellow.svg",
                color: "#F9EB8E",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
