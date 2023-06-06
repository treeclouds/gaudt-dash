import styles from "./cardAverage.module.css";
import Image from "next/image";

export const CardAverage = ({ data }) => {
  const status = "down";
  return (
    <div className={`${styles.card}`}>
      <div className={`${styles.mainContent}`}>
        <div className={`${styles.title}`}>{data.title}</div>
        <div className={`${styles.value}`}>
          <div className={`${styles.mainValue}`}>{data.mainValue}</div>
          <span className={`${styles.param}`}>
            <div className={`${styles.num}`}>
              <div className={`${styles.numText} mx-1`}>{data.param}</div>
              <Image
                alt={data.icon}
                src={data.icon}
                width={8}
                height={8}
              />
            </div>
          </span>
        </div>
        <div className={`${styles.footer}`}>
            {data.description}
        </div>
      </div>
      <div className={`${styles.divider} mt-2`}/>
      <div className={`${styles.footer}`}>
        <div className={`${styles.footerContent}`}>
            <div className={`${styles.footerCard}`}>
                <div className={`${styles.header}`}>
                    <div className={`${styles.footerTitle}`}>
                        Current Average Speed 
                    </div>
                    <div className={`mx-1`}>
                        <Image
                            alt={"/icons/rectangleic.svg"}
                            src={"/icons/rectangleic.svg"}
                            width={10}
                            height={4}
                        />
                    </div>
                </div>
                <div className={`${styles.footerBox}`}>
                    <div className={`${styles.footerValue}`}>
                       {data.average}
                    </div>
                </div>
            </div>
            <div className={`${styles.footerCard} mx-4`}>
                <div className={`${styles.header}`}>
                    <div className={`${styles.footerTitle}`}>
                        Free Flow Speed
                    </div>
                    <div className={`mx-1`}>
                        <Image
                            alt={"/icons/rectangleic.svg"}
                            src={"/icons/rectangleic.svg"}
                            width={10}
                            height={4}
                        />
                    </div>
                </div>
                <div className={`${styles.footerBox}`}>
                    <div className={`${styles.footerValue}`}>
                        {data.freeFlow}
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};
