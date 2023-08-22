import Image from "next/image";
import styles from "./dropDownCardAfforadbility.module.css";
import DropDownSearch from "../../../../components/inputs/dropDownSearch";
import { useEffect, useState } from "react";
import { getAllArea } from "../../../../api";
import DropDownOriginDestination from "../../../../components/DropDownOriginDestination";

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
  handleApply,
}) => {
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenDestination, setIsOpenDestination] = useState(false);
  const [data, setData] = useState([]);
  const [allData, setAllData] = useState([]);

  const [temp, setTemp] = useState({});
  const [temp2, setTemp2] = useState({});

  // const [origin, setOrigin] = useState("");
  // const [destination, setDestination] = useState("");

  async function getData() {
    try {
      const temp = await getAllArea("Jakarta");
      const names = temp.kelurahan.names.map(
        (obj) => obj.WADMKD + ", " + obj.WADMKK
      );
      setAllData(temp.kelurahan.names);
      setData(names);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getData();
  }, []);
  
  useEffect(() => {
    console.log("CHILD COMPONENT", origin, destination)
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
            {origin?.WADMKD} &#8594; {destination?.WADMKD}
          </>
        ) : origin ? (
          <>{origin?.WADMKD} &#8594;</>
        ) : null}
      </div>
    );
  }

  function handleCancel() {
    handleClose();
  }

  function getDataByWADMKD(WADMKD) {
    return allData.find((obj) => obj.WADMKD === WADMKD);
  }

  function validate() {
    if (temp && temp2) {
      return true;
    } else {
      return false;
    }
  }

  function handleApplyLocal() {
    setOrigin(temp);
    setDestination(temp2);
    handleOpen();
    handleApply();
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
      <div style={{ position: "relative" }}>
        {isOpen ? (
          <div className={`${styles.modal}`}>
            <div className={`${styles.modalContent}`}>
              <div className={`${styles.labelModal}`}>Origin</div>
              <div style={{ width: "100%" }}>
                {/* <DropDownSearch
                  isOpen={isOpenOrigin}
                  handleOpen={handleOpenOrigin}
                  handleClose={handleCloseDropDown}
                  listData={data}
                  label="Origin"
                  data={temp}
                  setData={setTemp}
                /> */}
                <DropDownOriginDestination
                  data={temp}
                  setData={setTemp}
                  listData={listData}
                  label="Origin"
                />
              </div>
            </div>
            <div className={`${styles.modalContent}`}>
              <div className={`${styles.labelModal}`}>Destination</div>
              <div style={{ width: "100%" }}>
                {/* <DropDownSearch
                  isOpen={isOpenDestination}
                  handleOpen={handleOpenDestination}
                  handleClose={handleCloseDropDown}
                  listData={data}
                  label="Destination"
                  data={temp2}
                  setData={setTemp2}
                /> */}
                <DropDownOriginDestination
                  data={temp2}
                  setData={setTemp2}
                  listData={listData}
                  label="Destination"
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
                onClick={() => {handleApplyLocal()}}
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
