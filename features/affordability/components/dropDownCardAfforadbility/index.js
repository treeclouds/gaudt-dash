import Image from "next/image";
import styles from "./dropDownCardAfforadbility.module.css";
import DropDownSearch from "../../../../components/inputs/dropDownSearch";
import { useEffect, useState } from "react";

const DropDownCardAfforadbility = ({
  placeholder,
  setFilter,
  isOpen,
  handleOpen,
  handleClose,
  origin,
  setOrigin,
  destination,
  setDestination,
}) => {
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenDestination, setIsOpenDestination] = useState(false);
  const [data, setData] = useState([]);
  // const [origin, setOrigin] = useState("");
  // const [destination, setDestination] = useState("");

  async function getData() {
    await fetch("https://api.gaudt.com/hnt/getlocations?city=Jakarta").then(
      async (res) => {
        const data = await res.json();
        setData(data.WADMKD.names);
      }
    );
  }

  useEffect(() => {
    getData();
  }, []);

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
    setOrigin("");
    setDestination("");
    handleClose();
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
                <DropDownSearch
                  isOpen={isOpenOrigin}
                  handleOpen={handleOpenOrigin}
                  handleClose={handleCloseDropDown}
                  listData={data}
                  label="Origin"
                  setData={setOrigin}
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
                  listData={data}
                  label="Destination"
                  setData={setDestination}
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
                  setFilter([origin, destination]);
                  handleOpen(false);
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
