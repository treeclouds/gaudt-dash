import styles from "./filterAffordability.module.css";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";
import SelectMode from "../selectMode";
import { useEffect, useState } from "react";
import Image from "next/image";
import ModalCompareMap from "../modalCompareMap";
import { DropDown } from "../../../../components/inputs/dropdown";
const FilterComponent = ({ setIsCompare, origin, setOrigin, destination, setDestination, transport, setTransport }) => {
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [isOpenMode, setIsOpenMode] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  // const [location, setLocation] = useState([]); // index 0 = origin, index 1 = destination
  // const [mode, setMode] = useState("");
  useEffect(() => {
    console.log("Origin Test", origin)
    console.log("Transportation", transport)
   
  }, [origin, destination, transport])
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
  }

  function handleModeOpen() {
    setIsOpenMode(!isOpenMode);
    setIsOpenLocation(false);
    setIsOpenCompare(false);
  }
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.label}`}>Layer</div>
      <div
        className={`${styles.inputContainer}`}
        style={{ height: "48px", zIndex: "1" }}
      >
        <DropDownCardAfforadbility
          placeholder={"Select Origin and Destination"}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          // setFilter={setLocation}
          isOpen={isOpenLocation}
          handleOpen={handleLocationOpen}
          handleClose={() => {
            setIsOpenLocation(false);
          }}
        />
      </div>
      <div className={`${styles.inputContainer}`}>
        <DropDown placeholder={"Select Mode"} name={transport} items={transportData} setValue={setTransport} />
      </div>
      <div className={`${styles.rightContent}`}>
        <div
          className={`${styles.btnCompare}`}
          onClick={() => {
            setOpenModal(true);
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
        {openModal ? (
          <ModalCompareMap
            setOpenModal={setOpenModal}
            setIsCompare={setIsCompare}
          />
        ) : null}
      </div>
    </div>
  );
};

export default FilterComponent;
