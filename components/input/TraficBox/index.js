import style from "./trafic.module.css";
import Image from "next/image";
export const TraficBox = ({ Title, data, desc = null }) => {

  return (
    <div className="border rounded">
      <div
        className={`w-100 ms-3  ${style.box}`}
        style={{ color: "#6C63F0", fontSize: "14px" }}
      >
        <Image
          alt="/icons/monitor.svg"
          src={"/icons/monitor.svg"}
          width={20}
          height={20}
        />
        <span>
          {Title}
        </span>
      </div>
      <div className={`w-100 ms-3  ${style.box}`} style={{ fontSize: "18px" }}>
        {data}
        <span style={{ fontSize:"12px", background:"#FEF3F2"}}>
        +40
        <Image className="border"
            alt={
              data.status == "up" ? "/icons/upgreen.svg" : "/icons/downred.svg"
            }
            src={
              data.status == "up" ? "/icons/upgreen.svg" : "/icons/downred.svg"
            }
            width={10}
            height={10}
          />
        </span>
      </div>
      
      <div className={`w-100 ms-3  ${style.box}`} style={{ fontSize: "12px" }}>
        {desc}
      </div>
    </div>
  );
};

export default TraficBox;
