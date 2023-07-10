import useTranslation from "next-translate/useTranslation"
import styles from "./cardAverage.module.css"
import Image from "next/image"

export const CardAverage = ({ data }) => {
  let { t } = useTranslation()
  const status = "down"
  return (
    <div className={`${styles.card}`}>
      <div className={`${styles.mainContent}`}>
        <div className={`${styles.title}`}>{data.title}</div>

        <div className={`${styles.body}`}>
          <div className={`${styles.mainValue}`}>
            <div className={`${styles.value}`}>{data.mainValue}</div>
            <div className={`${styles.param}`}>
              <div className={`${styles.num}`}>
                <div className={`${styles.numText}`}>{data.param}</div>
                <div className={`${styles.icon}`}>
                  <Image alt={data.icon} src={data.icon} width={8} height={8} />
                </div>
              </div>
            </div>
          </div>
          <div className={`${styles.footer}`}>{data.description}</div>
        </div>
        <div className={`${styles.divider} mt-2`} />
        <div className={`${styles.footer}`}>
          <div className={`${styles.leftFooter}`}>
            <div className={`${styles.footerContent}`}>
              <div className={`${styles.footerTitle}`}>
                {t("common:currentAverageSpeed")}
                <div className={`mx-1`}>
                  <Image
                    alt={"/icons/rectangleic.svg"}
                    src={"/icons/rectangleic.svg"}
                    width={10}
                    height={4}
                  />
                </div>
              </div>
              <div className={`${styles.footerValue}`}>
                <div className={`${styles.footerText}`}>{data.average}</div>
              </div>
            </div>
            <div
              className={`${styles.footerBlock}`}
              style={{ backgroundColor: "#3D93E3" }}
            />
          </div>
          <div className={`${styles.rightFooter}`}>
            <div className={`${styles.footerContent}`}>
              <div className={`${styles.footerTitle}`}>
                {t("common:freeFlowSpeed")}
                <div className={`mx-1`}>
                  <Image
                    alt={"/icons/rectangleic.svg"}
                    src={"/icons/rectangleic.svg"}
                    width={10}
                    height={4}
                  />
                </div>
              </div>
              <div className={`${styles.footerValue}`}>
                <div className={`${styles.footerText}`}>{data.freeFlow}</div>
              </div>
            </div>
            <div
              className={`${styles.footerBlock}`}
              style={{ backgroundColor: "#77BAF9" }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
