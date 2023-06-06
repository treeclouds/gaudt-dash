import styles from "./cardTime.module.css";
import Image from "next/image";

export const CardTime = () => {
  const status = "down";
  function formatCurrency(_price) {
    let val = (_price / 1).toFixed(0).replace(".", ",");
    const result = "Rp" + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return result;
  }

  return (
    // Card
    <div className={`${styles.card}`}>
      {/* Body */}
      <div className={`${styles.body}`}>
        {/* Title */}
        <div className={`${styles.title}`}>
          <div className={`icon`}>
            <Image
              alt="/icons/rupiah.svg"
              src={"/icons/rupiah.svg"}
              width={20}
              height={15}
            />
          </div>
          <div className={`${styles.label}`}>Total Congested Cost</div>
        </div>
        {/* Content */}
        <div className={`${styles.content}`}>
          <div className={`${styles.values}`}>{formatCurrency(601487373)}</div>
          <span className={`${styles.param}`}>
            <div className={`${styles.num}`}>
              +40
              <Image
                alt={status == "up" ? "/icons/upgreen.svg" : "/icons/upred.svg"}
                src={status == "up" ? "/icons/upgreen.svg" : "/icons/upred.svg"}
                width={8}
                height={8}
              />
            </div>
          </span>
        </div>
        <div className={`${styles.time}`}>
          Time: <b>Day</b>
          <Image
            alt={"/icons/drop.svg"}
            src={"/icons/drop.svg"}
            width={6}
            height={8.33}
          />
        </div>
      </div>
    </div>
  );
};
