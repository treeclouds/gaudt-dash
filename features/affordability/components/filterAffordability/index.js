import styles from "./filterAffordability.module.css";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";
import SelectMode from "../selectMode";
import { useState } from "react";
import Image from "next/image";
import ModalCompareMap from "../modalCompareMap";
import { DropDown } from "../../../../components/inputs/dropdown";
const FilterComponent = ({setIsCompare}) => {
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [isOpenMode, setIsOpenMode] = useState(false);
  const [isOpenCompare, setIsOpenCompare] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [location, setLocation] = useState([]); // index 0 = origin, index 1 = destination
  const [mode, setMode] = useState("");
  const transportData = [
    "Public Transport",
    "Ride Hailing Car",
    "Ride Hailing Motorcycle",
    "Private Car",
    "Private Motorcycle",
  ];
  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
    setIsOpenMode(false);
    setIsOpenCompare(false);
  }

  function handleModeOpen() {
    setIsOpenMode(!isOpenMode);
    setIsOpenLocation(false);
    setIsOpenCompare(false);
  }
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.label}`}>Layer</div>
      <div className={`${styles.inputContainer}`}>
        <DropDownCardAfforadbility
          setFilter={setLocation}
          isOpen={isOpenLocation}
          handleOpen={handleLocationOpen}
          handleClose={() => {
            setIsOpenLocation(false);
          }}
        />
      </div>
      <div className={`${styles.inputContainer}`}>
        <DropDown
           name={mode}
           items={transportData}
           setValue={setMode}
        />
      </div>
      <div className={`${styles.rightContent}`}>
        <div
          className={`${styles.btnCompare}`}
          onClick={() => {
            setIsOpenCompare(!isOpenCompare);
          }}
        >
          Compare Map
          <div>
            <Image
              alt="/icons/dropdownCloseWhite.svg"
              src={"/icons/dropdownCloseWhite.svg"}
              width={13}
              height={13}
            />
          </div>
          
        </div>
        {isOpenCompare ? (
          <div className={`${styles.compareContainer}`}>
            <div
              className={`${styles.compareList}`}
              onClick={() => {
                setOpenModal(!openModal);
              }}
            >
              Compare Modes in Same Area
            </div>
            <div
              className={`${styles.compareList}`}
              onClick={() => {
                setOpenModal(!openModal);
              }}
            >
              Compare Different Area
            </div>
          </div>
        ) : null}
        {openModal ? <ModalCompareMap setOpenModal={setOpenModal} setIsCompare={setIsCompare}/> : null}
      </div>
    </div>
  );
};

export default FilterComponent;
