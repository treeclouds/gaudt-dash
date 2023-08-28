import styles from "./filterAffordability.module.css";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";
import SelectMode from "../selectMode";
import { useEffect, useState } from "react";
import Image from "next/image";
import ModalCompareMap from "../modalCompareMap";
import { DropDown } from "../../../../components/inputs/dropdown";

const FilterComponent = ({
  listData,
  setIsCompare,
  origin,
  setOrigin,
  destination,
  setDestination,
  origin2,
  setOrigin2,
  destination2,
  setDestination2,
  transport,
  setTransport,
  transport2,
  setTransport2,
  handleApply,
}) => {
  const [isOpenLocation, setIsOpenLocation] = useState(false);
  const [isOpenMode, setIsOpenMode] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  // const [location, setLocation] = useState([]); // index 0 = origin, index 1 = destination
  useEffect(() => {
    console.log("ORIGIN", destination)
  }, [origin, destination]);
  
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
          listData={listData}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          isOpen={isOpenLocation}
          handleOpen={handleLocationOpen}
          handleClose={() => {
            setIsOpenLocation(false);
          }}
          handleApply={handleApply}
        />
      </div>
      <div className={`${styles.inputContainer}`}>
        <DropDown
          placeholder={"Select Mode"}
          name={transport}
          items={transportData}
          setValue={setTransport}
        />
      </div>
      <div className={`${styles.rightContent}`}>
        <div
          className={`${styles.btnCompare}`}
          onClick={() => {
            setOpenModal(true);
            // setIsCompare(true);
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
            origin1={origin}
            setOrigin1={setOrigin}
            origin2={origin2}
            setOrigin2={setOrigin2}
            destination1={destination}
            setDestination1={setDestination}
            destination2={destination2}
            setDestination2={setDestination2}
            transport={transport}
            setTransport={setTransport}
            transport2={transport2}
            setTransport2={setTransport2}
          />
        ) : null}
      </div>
    </div>
  );
};

export default FilterComponent;
