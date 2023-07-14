import Image from "next/image";
import DropDownSearch from "../../../../components/inputs/dropDownSearch";
import SelectMode from "../selectMode";
import styles from "./filterCompare.module.css";
import { useState } from "react";

const FilterCompare = ({setIsCompare}) => {
  const [mode, setMode] = useState("");
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.filter}`}>
        Layer
        <DropDownSearch label="origin" />
        <SelectMode setData={setMode}/>
        <div className={`${styles.btn}`} onClick={() => setIsCompare(false)}>
          <Image
            alt="/icons/cancel.svg"
            src={"/icons/cancel.svg"}
            width={10}
            height={10}
            style={{ marginLeft: "14px" }}
          />
        </div>
      </div>
      {/* TODO: ADD a MAP */}
    </div>
  );
};

export default FilterCompare;
