import style from "../TraficBox.module.css"
import Image from "next/image";
export const CompaAB = ({ avalue, bvalue,icon  }) => {
  
  
  return (
    <>
        <div className="col py-3">
          <div className={`w-90 ms-3 mt-1  `} style={{ fontSize: "14px" }}>
            {avalue}
            <Image
              alt={`${icon}`}
              src={`${icon}`}
              className={`${style.blue} ms-1 me-1`}
              width={16}
              height={12}
              style={{fill:"#12B76A"}}
            />
          </div>
          <div
            className={`w-100 ms-3 mt-1 fw-bold d-flex align-items-center ${style.box}`}
            style={{ fontSize: "24px" }}
          >
            {bvalue}
          </div>
        </div>
    
    </>
  );
};

export default CompaAB