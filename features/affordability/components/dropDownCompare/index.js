import Image from "next/image";
import { useState } from "react";
import styles from "./dropDownCompare.module.css";
const DropDownCompare = ({ isOpen, handleOpen, handleOpenModal, setCompare }) => {
  const [] = useState();
  const dummyData = ["Compare Modes in Same Area", "Compare Different Area"];
  return (
    <div className={styles.container}>
      <div
        className={`${styles.btnCompare}`}
        onClick={() => {
          handleOpen(!isOpen);
        }}
      >
        <div className={``}>Compare Map</div>
        <div>
          <Image
            alt="/icons/dropDownCloseWhite_v2.svg"
            src={"/icons/dropDownCloseWhite_v2.svg"}
            width={13}
            height={13}
            style={{ marginLeft: "8px" }}
          />
        </div>
      </div>
      {isOpen ? (
        <div className={`${styles.modal}`}>
          {dummyData.map((val, index) => {
            return (
              <div
                key={index}
                onClick={() => {
                  setCompare(val);
                  handleOpenModal(true);
                }}
                style={{ width: "100%" }}
              >
                <div className={`${styles.content}`}>{val}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      {/* <MultiSelect
        options={options}
        value={filter !== [] ? filter : {}}
        onChange={setFilter}
        required={true}
      /> */}
    </div>
  );
};

export default DropDownCompare;
