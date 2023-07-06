import { useState } from "react";
import { MultipleSelect } from "../../../../../components/inputs/multipleSelect";
import styles from "./filter.module.css";
import DropDownCardAfforadbility from "../../../components/dropDownCardAfforadbility";
import SelectMode from "../../../components/selectMode";
import Image from "next/image";

const Fillter = () => {
  const [filterTransport, setFilterTransport] = useState([]);
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenMode, setIsOpenMode] = useState(false);
  const [isOpenCompare, setIsOpenCompare] = useState(false);

  function handleOpenOrigin() {
    setIsOpenOrigin(!isOpenOrigin);
    setIsOpenMode(false);
  }

  function handleClose() {
    setIsOpenOrigin(false);
    setIsOpenMode(false);
  }

  function handleOpenMode() {
    setIsOpenMode(!isOpenMode);
    setIsOpenOrigin(false);
  }

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.leftContent}`}>
        <div className={`${styles.label}`}>Layer</div>
        <div className={`${styles.multiInput}`}>
          <DropDownCardAfforadbility
            placeholder="Select Origin and Destination"
            filter={filterTransport}
            setFilter={setFilterTransport}
            isOpen={isOpenOrigin}
            handleClose={handleClose}
            handleOpen={handleOpenOrigin}
          />
        </div>
        <div className={`${styles.multiInput}`}>
          <SelectMode isOpen={isOpenMode} handleOpen={handleOpenMode} />
        </div>
      </div>
      <div
        className={`${styles.btnCompare}`}
        onClick={() => {
          setIsOpenCompare(!isOpenCompare);
        }}
      >
        <div className={``}>Compare Map</div>
        <div>
          <Image
            alt="/icons/dropdownCloseWhite.svg"
            src={"/icons/dropdownCloseWhite.svg"}
            width={13}
            height={13}
            style={{ marginLeft: "8px" }}
          />
        </div>
      </div>
      {isOpenCompare ? (
        <div className={`${styles.dropDown}`}>
          <div className={`${styles.dropDownContent}`}></div>
        </div>
      ) : null}
    </div>
  );
};

export default Fillter;
