import Image from "next/image";
import styles from "./selectMode.module.css";
import { useState } from "react";

const SelectMode = ({ isOpen, handleOpen, setData }) => {
  const [mode, setMode] = useState();
  const dummyData = [
    "Public Transport",
    "Ride Hailing Car",
    "Ride Hailing Motorcycle",
    "Private Car",
    "Private Motorcycle",
  ];
  return (
    <div className={styles.container}>
      <div
        className={`${isOpen ? styles.boxActive : styles.box}`}
        onClick={() => {
          handleOpen(!isOpen);
        }}
      >
        <div className={styles.dropbox}>
          {mode >= 0 ? (
              <div className={styles.label}>{dummyData[mode]}</div>
            ) : (
              <div className={styles.placeholder}>Select Mode</div>
            )}
          
          <div className={styles.image}>
            {isOpen ? (
              <Image
                alt="/icons/dropdownOpen.svg"
                src={"/icons/dropdownOpen.svg"}
                width={13}
                height={13}
                style={{ marginRight: "14px" }}
              />
            ) : (
              <Image
                alt="/icons/dropdownClose.svg"
                src={"/icons/dropdownClose.svg"}
                width={13}
                height={13}
                style={{ marginRight: "14px" }}
              />
            )}
          </div>
        </div>
      </div>
      {isOpen ? (
        <div className={`${styles.modal}`}>
          {dummyData.map((val, index) => {
            return (
              <div key={index} onClick={() => {setMode(index); setData(val); handleOpen(false)}} style={{width: '100%'}}>
                {index === mode ? (
                  <div className={`${styles.contentActive}`}>
                    <div className={`${styles.labelActive}`}>
                        {val}
                    </div>
                    <div className={`${styles.imageCheck}`}>
                        <Image
                            alt="/icons/affordability/check.svg"
                            src={"/icons/affordability/check.svg"}
                            width={14}
                            height={14}
                        />
                    </div>
                  </div>
                ) : (
                  <div className={`${styles.content}`}>{val}</div>
                )}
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

export default SelectMode;
