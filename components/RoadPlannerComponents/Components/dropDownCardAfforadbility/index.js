import Image from "next/image";
import styles from "./dropDownCardAfforadbility.module.css";
import DropDownSearch from "../dropDownSearch";
import { useEffect, useState } from "react";
import { getDataAccessibilityFunction } from "../../../../api/saga";

const DropDownCardAfforadbility = ({
  placeholder,
  isOpen,
  handleOpen,
  handleClose,
  setStartPoint,
  setEndPoint,
}) => {
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenDestination, setIsOpenDestination] = useState(false);
  const [data, setData] = useState([]);
  const [temp, setTemp] = useState("");
  const [temp2, setTemp2] = useState("");
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);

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

  function handleCancel() {
    setOrigin("");
    setDestination("");
    handleClose();
  }

  function handleApply() {
    let searchStart = [origin?.latitude, origin?.longitude];
    let searchEnd = [destination?.latitude, destination?.longitude];

    setStartPoint(searchStart);
    setEndPoint(searchEnd);
    handleOpen(false);
 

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
          <div className={styles.label}>
            {origin?.name && destination?.name
              ? `${origin?.name} → ${destination?.name}`
              : placeholder}
          </div>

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
                  setOrigin={setOrigin}
                  setDestination={setDestination}
                  label="Origin"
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
                  setOrigin={setOrigin}
                  setDestination={setDestination}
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
                onClick={() => {
                  handleApply();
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

export default DropDownCardAfforadbility;
