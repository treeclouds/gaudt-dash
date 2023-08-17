import Image from "next/image";
import DropDownSearch from "../../../../components/inputs/dropDownSearch";
import SelectMode from "../selectMode";
import styles from "./filterCompare.module.css";
import { useEffect, useState } from "react";
import { DropDown } from "../../../../components/inputs/dropdown";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";

const FilterCompare = ({ setIsCompare, origin, setOrigin, destination, setDestination }) => {
  const [mode, setMode] = useState("");
  const [isOpenLocation, setIsOpenLocation] = useState(false);

  const transportData = [
    "Public Transport",
    "Ride Hailing Car",
    "Ride Hailing Motorcycle",
    "Private Car",
    "Private Motorcycle",
  ];

  function handleLocationOpen() {
    setIsOpenLocation(!isOpenLocation);
  }

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.filter}`} style={{zIndex: "1"}}>
        Layer
        <DropDownCardAfforadbility
          placeholder={"Select Origin and Destination"}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          isOpen={isOpenLocation}
          handleOpen={handleLocationOpen}
          handleClose={() => {
            setIsOpenLocation(false);
          }}
        />
        <DropDown
          name={mode}
          items={transportData}
          setValue={setMode}
        />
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
