import styles from "./cardFooter.module.css";
import Image from "next/image";

export const CardFooter = ({data}) => {
  return (
    <div className={`${styles.footerCard}`}>
      <div className={`${styles.footerBody}`}>
        <div className={`${styles.header}`}>
          <div className={`${styles.footerTitle}`}>{data.title}</div>
          <div className={`mx-1`}>
            <Image
              alt={data.icon}
              src={data.icon}
              width={10}
              height={4}
            />
          </div>
        </div>
        <div className={`${styles.value}`}>
          {data.value}
        </div>
      </div>
      
      <div className={`${styles.footerBlock}`} style={{backgroundColor: data.color}}/>
    </div>
  );
};
