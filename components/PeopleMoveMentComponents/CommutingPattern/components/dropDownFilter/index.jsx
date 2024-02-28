import { useEffect, useState } from "react";
import styles from "./dropDownFilter.module.css";
import Image from "next/image";
import DropDownSearch from "../dropDownSearch";
import { getLocations } from "../../getAPI";
import { formatSubstring } from "../../../../../utils/formatter";

const DropDownFilter = ({
  listData,
  transport,
  placeholder,
  isOpen,
  handleOpen,
  handleClose,
  origin = "",
  setOrigin,
  destination,
  setDestination,

  handleApply,
  globalSummary,
  setSearchByDropdown,
  searchByDropdown,
}) => {
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenDestination, setIsOpenDestination] = useState(false);
  const [dataDestination, setDataDestination] = useState([]);
  const [temp, setTemp] = useState("");
  const [temp2, setTemp2] = useState("");
  

  async function getListDestination() {
    try {
      await getLocations({ transport: transport, origin: temp?.[0] }).then(
        (res) => {
          setDataDestination(res.dataset.source.slice(1));
        }
      );
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    // getData();
    if (temp) {
      setDataDestination([]);
      getListDestination();
      setTemp2("");
    }
  }, [temp]);

  useEffect(() => {
    if (origin) {
      setTemp(origin);
    } else {
      setTemp("");
    }

    if (destination) {
      setTemp2(destination);
    } else {
      setTemp2("");
    }
    handleApply();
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

  function handleApplyLocal() {
  setOrigin(temp);
  setDestination(temp2);
    handleClose();
    setSearchByDropdown(true);
  }

  function handleCancel() {
    setOrigin("");
    setDestination("");
    handleClose();
  }
  function removeHalte(_data) {
    return String(_data)
      .replace(/HALTE|- NONBRT| STASIUN|- BRT|"|'/g, "")
      .trim();
  }

  function selectedFormat() {
    return (
      <div className={styles.filterData}>
        {origin && destination ? (
          <>
            {formatSubstring(
              `${removeHalte(origin?.[1] || "")} → ${removeHalte(
                destination?.[1] || ""
              )}`,
              15
            )}
          </>
        ) : origin ? (
          <>{removeHalte(origin?.[1] || "")} &#8594;</>
        ) : null}
      </div>
    );
  }

  function selectedFormatFromMap() {
    return (
      <div className={styles.filterData}>
        {formatSubstring(
          `${removeHalte(globalSummary?.origin)}->${removeHalte(
            globalSummary?.destination
          )}`,
          15
        )}
      </div>
    );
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
          {origin?.length < 1 &&
          (globalSummary.origin === "" || globalSummary.destination === "") &&
          !searchByDropdown ? (
            <div className={styles.placeholder}>{placeholder}</div>
          ) : (
            <div className={styles.label}>
              {!searchByDropdown ? selectedFormatFromMap() : selectedFormat()}
            </div>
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
            ) : origin && destination ? (
              <Image
                alt="/icons/dropdownClose.svg"
                src={"/icons/close.svg"}
                width={17}
                height={17}
                style={{ marginRight: "14px" }}
                onClick={() => {
                  handleCancel();
                }}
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

      <div style={{ position: "relative", zIndex: "1" }}>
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
                  globalSummary={[removeHalte(globalSummary?.origin), removeHalte(globalSummary?.destination)]}
                  searchByDropdown={searchByDropdown}
                  setSearchByDropdown={setSearchByDropdown}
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
                  listData={dataDestination}
                  label="Destination"
                  data={temp2}
                  setData={setTemp2}
                  globalSummary={[removeHalte(globalSummary?.origin), removeHalte(globalSummary?.destination)]}
                  searchByDropdown={searchByDropdown}
                  setSearchByDropdown={setSearchByDropdown}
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
    </div>
  );
};

export default DropDownFilter;
