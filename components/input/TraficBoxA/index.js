import Image from "next/image";
import style from "./TraficBox.module.css";
import { CompaAB } from "./CompaAB/index";

export const TraficBoxA = ({
  Title,
  data,
  desc = null,
  user,
  colorte = null,
  icon = `/icons/Rectangleic.svg`,
  upicon,
  avalue,
  bvalue,
}) => {

  if (colorte) {
    colorte = colorte;
  } else {
    colorte = "#6C63F0";
  }
  var paramcol;
  if (user != "B") {
    paramcol = "col";
  }
  return (
    <div className={`${paramcol}`}>
      <div className="border rounded py-2 parent">
        <div
          className={`w-100 ms-3 mt-1 fw-bold title `}
          style={{ color: colorte, fontSize: "14px" }}
        >

          <span className="fw-bolder">{Title}</span>
        </div>
        <div
          className={`w-100 ms-3 mt-1 fw-bold d-flex align-items-center ${style.box}`}
          style={{ fontSize: "30px" }}
        >
          {data}
        </div>

        <div className={`w-90 ms-3 mt-1  `} style={{ fontSize: "12px" }}>
          {desc}
        </div>
        <div className="border ms-3 me-3 mt-3 "></div>
        <div className="row">
          {avalue.map((kok, kek) => {
            return (
                <CompaAB avalue={avalue[kek]} bvalue={bvalue[kek]} icon = {icon}/>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TraficBoxA;
