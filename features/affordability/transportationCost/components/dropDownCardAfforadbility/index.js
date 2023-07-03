import Image from "next/image";
import styles from "./dropDownCardAfforadbility.module.css";
import DropDownSearch from "../../../../../components/inputs/dropDownSearch";
import { useState } from "react";


const DropDownCardAfforadbility = ({ label, filter, setFilter, isOpen, handleOpen }) => {
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenDestination, setIsOpenDestination] = useState(false);

  function handleOpenOrigin() {
    setIsOpenDestination(false);
    setIsOpenOrigin(!isOpenOrigin);
  }

  function handleOpenDestination(){
    setIsOpenOrigin(false);
    setIsOpenDestination(!isOpenDestination);
  }
  return (
    <div className={styles.container}>
      <div
        className={styles.box}
        onClick={() => {
            handleOpen(!isOpen);
        }}
      >
        <div className={styles.dropbox}>
          {filter.length < 1 ? (
            <div className={styles.placeholder}> {label} </div>
          ) : (
            <div className={styles.label}>{selectedFormat()}</div>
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
          <div className={`${styles.modalContent}`}>
            <div className={`${styles.labelModal}`}>
                Origin
            </div>
            <DropDownSearch isOpen={isOpenOrigin} handleOpen={handleOpenOrigin}/>
          </div>
          <div className={`${styles.modalContent}`}>
            <div className={`${styles.labelModal}`}>
              Destination
            </div>
            <DropDownSearch isOpen={isOpenDestination} handleOpen={handleOpenDestination}/>
          </div>
          <div className={`${styles.actionContent}`}>
            <div className={`${styles.btnCancel}`}>Cancel</div>
            <div className={`${styles.btn}`}>Apply</div>
          </div>  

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

export default DropDownCardAfforadbility;