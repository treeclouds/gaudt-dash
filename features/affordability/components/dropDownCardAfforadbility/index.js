import Image from "next/image";
import styles from "./dropDownCardAfforadbility.module.css";

import { useEffect, useState } from "react";
import { getAllArea } from "../../../../api";
import DropDownSearch from "../dropDownSearch";
import { formatSubstring } from "../../../../utils/formatter";

const DropDownCardAfforadbility = ({
  listData,
  placeholder,
  setFilter,
  isOpen,
  handleOpen,
  handleClose,
  origin,
  setOrigin,
  destination,
  setDestination,
  handleApply
}) => {
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenDestination, setIsOpenDestination] = useState(false);
  const [data, setData] = useState([]);
  const [temp, setTemp] = useState("");
  const [temp2, setTemp2] = useState("");

  // const [origin, setOrigin] = useState("");
  // const [destination, setDestination] = useState("");

  async function getData() {
    try {
      const temp = await getAllArea("Jakarta");
      setData(temp?.kelurahan?.names);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    if (origin) {
      setTemp(origin);
    } else {
      setTemp("");
    }
   
    if (destination) {
      setTemp2(destination)
    } else {
      setTemp2("")
    }
   
  }, [origin, destination]);

  function handleOpenOrigin() {
    setIsOpenDestination(false);
    setIsOpenOrigin(!isOpenOrigin);
  }

  function handleCloseDropDown() {
    setIsOpenOrigin(false);
    setIsOpenDestination(false);
  }

  function handleOpenDestination() {
    setIsOpenOrigin(false);
    setIsOpenDestination(!isOpenDestination);
  }

  function handleText(text) {
    if (text.split(",")[0].length > 6) {
      return text.slice(0, 10) + "...";
    } else {
      return text;
    }
  }

  function selectedFormat() {
    return (
      <div className={styles.filterData}>
        {origin && destination ? (
          <>
            {formatSubstring(`${origin?.WADMKD} → ${destination?.WADMKD}`, 15)}
          </>
        ) : origin ? (
          <>{origin?.WADMKD} &#8594;</>
        ) : null}
      </div>
    );
  }

  function handleCancel() {
    setOrigin("");
    setDestination("");
    handleClose();
  }

  function handleApplyLocal() {
    const coordinate = temp.centroid
    let tempOrigin = temp;
    tempOrigin["longitude"] = coordinate.lng;
    tempOrigin["latitude"] = coordinate.lat;
    let tempDestination;
    if (temp2) {
      const coordinate2 = temp2.centroid
      tempDestination = temp2;
      tempDestination["longitude"] = coordinate2.lng;
      tempDestination["latitude"] = coordinate2.lat;
    } else {
      tempDestination = null;
    }
   
    handleApply(tempOrigin, tempDestination);
    // setTemp("");
    // setTemp2("");
    handleOpen();
  }
  
  return (
    <div className={`${styles.container}`}>
      <div
        className={`${isOpen ? styles.boxActive : styles.box}`}
        onClick={() => {
          handleOpen(!isOpen);
        }}
      >
        <div className={styles.dropbox}>
          {origin === "" ? (
            <div className={styles.placeholder}>{placeholder}</div>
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
      <div style={{ position: "relative", zIndex: '1' }}>
        {isOpen ? (
          <div className={`${styles.modal}`}>
            <div className={`${styles.modalContent}`}>
              <div className={`${styles.labelModal}`}>Origin</div>
              <div style={{ width: "100%" }}>
                <DropDownSearch
                  isOpen={isOpenOrigin}
                  handleOpen={handleOpenOrigin}
                  handleClose={handleCloseDropDown}
                  listData={listData}
                  label="Origin"
                  data={temp}
                  setData={setTemp}
                />
              </div>
            </div>
            <div className={`${styles.modalContent}`}>
              <div className={`${styles.labelModal}`}>Destination</div>
              <div style={{ width: "100%" }}>
                <DropDownSearch
                  isOpen={isOpenDestination}
                  handleOpen={handleOpenDestination}
                  handleClose={handleCloseDropDown}
                  listData={listData}
                  label="Destination"
                  data={temp2}
                  setData={setTemp2}
                />
              </div>
            </div>
            <div className={`${styles.actionContent}`}>
              <div
                className={`${styles.btnCancel}`}
                onClick={() => {
                  handleCancel();
                }}
              >
                Cancel
              </div>
              <div
                className={`${styles.btn}`}
                onClick={() => {
                  handleApplyLocal();
                }}
              >
                Apply
              </div>
            </div>
          </div>
        ) : null}
      </div>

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
