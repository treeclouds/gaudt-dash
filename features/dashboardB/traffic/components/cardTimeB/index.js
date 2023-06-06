import styles from "./cardTimeB.module.css";
import Image from "next/image";

export const CardTimeB = () => {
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
          <div className={`${styles.label}`}>Total Congested Cost</div>
        </div>
        {/* Content */}
        <div className={`${styles.content}`}>
          <div className={`${styles.values}`}>
            <div className={`${styles.labelValues}`}>{formatCurrency(601487373)}</div>

            <span className={`${styles.param}`}>
              <div className={`${styles.num}`}>
                <div className={`${styles.numText} mx-1`}>+40</div>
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
          </div>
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
