import styles from "./cardFromB.module.css";
import Image from "next/image";

//  sample DATA
//   const data = {
//     title: "Median Income",
//     colorTitle: "#6c63f0"
//     icon: "monitorActive.svg",
//     value: "256",
//     param: "+40",
//     footer: "From Feb 20, 2022 - May 20, 2022"
//   };

export const CardFromB = ({ data }) => {
  const status = "down";
  return (
    <div className={`${styles.card}`}>
      <div className={`${styles.body}`}>
        <div className={`${styles.header}`} style={{ color: data.colorTitle }}>
          {data.title}
        </div>
        <div className={`${styles.content}`}>
          <div className={`${styles.valuesContainer}`}>
            <div className={`${styles.value}`}>{data.value}</div>
            {data.param ? (
              <span className={`${styles.param}`}>
                <div className={`${styles.num}`}>
                  <div className={`${styles.numText}`}>
                    {data.param}
                  </div>
                  <Image
                    alt={
                      status == "up" ? "/icons/upgreen.svg" : "/icons/upred.svg"
                    }
                    src={
                      status == "up" ? "/icons/upgreen.svg" : "/icons/upred.svg"
                    }
                    width={8}
                    height={8}
                    style={{marginBottom: '1px'}}
                  />
                </div>
              </span>
            ) : null}
          </div>
          <div className={`${styles.from}`}>{data.footer}</div>
        </div>
      </div>
      {/* <div className={`body`}>
        <div className={`${styles.title}`}>
          <div className={`${styles.label}`} style={{ color: data.colorTitle }}>
            {data.title}
          </div>
        </div>
        <div className={`${styles.content} pt-3`}>
          <div className={`${styles.valuesContainer}`}>
            <div className={`${styles.values}`}>{data.value}</div>
            {data.param ? (
              <span className={`${styles.param}`}>
                <div className={`${styles.num}`}>
                  {data.param}
                  <Image
                    alt={
                      status == "up" ? "/icons/upgreen.svg" : "/icons/upred.svg"
                    }
                    src={
                      status == "up" ? "/icons/upgreen.svg" : "/icons/upred.svg"
                    }
                    width={8}
                    height={8}
                  />
                </div>
              </span>
            ) : null}
          </div>
        </div>
        <div className={`${styles.from}`}>{data.footer}</div>
      </div> */}
    </div>
  );
};
