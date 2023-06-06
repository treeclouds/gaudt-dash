import styles from "./cardFrom.module.css";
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

export const CardFrom = ({ data }) => {
  const status = "down";
  return (
    <div className={`${styles.card}`}>
      <div className={`body`}>
        <div className={`${styles.title}`}>
          <div className={`icon`}>
            <Image
              alt={`/icons/${data.icon}`}
              src={`/icons/${data.icon}`}
              width={16}
              height={12}
            />
          </div>
          <div className={`${styles.label}`} style={{ color: data.colorTitle }}>
            {data.title}
          </div>
        </div>
        <div className={`${styles.content}`}>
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
        <div className={`${styles.from}`}>{data.footer}</div>
      </div>
    </div>
  );
};
