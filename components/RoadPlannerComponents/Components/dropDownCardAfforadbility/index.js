import Image from "next/image";
import { useState } from "react";
import DropDownSearch from "../dropDownSearch";
import styles from "./dropDownCardAfforadbility.module.css";

const DropDownCardAfforadbility = ({
  placeholder,
  isOpen,
  handleOpen,
  handleClose,
  setStartPoint,
  setEndPoint,
  startAddress,
  endAddress,
  setMiniReload,
  miniReload
}) => {
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenDestination, setIsOpenDestination] = useState(false);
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
    setStartPoint(null);
    setEndPoint(null);
    handleClose();
  }

  function handleApply() {
    let searchStart = [origin?.latitude, origin?.longitude];
    let searchEnd = [destination?.latitude, destination?.longitude];

    setStartPoint(searchStart);
    setEndPoint(searchEnd);
    handleOpen(false);
    setMiniReload(!miniReload);

  }

  function shortenAddress(longAddress) {
    const words = longAddress.split(", ");

    if (words[0].length < 5) {
      return words[0] + ", " + words[1];
    } else {
      return words[0];
    }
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
            {origin?.name || destination?.name || startAddress || endAddress
              ? `${shortenAddress(
                  origin?.name ?? startAddress
                )} → ${shortenAddress(destination?.name ?? endAddress)}`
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
                  origin={origin}
                  destination={destination}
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
                  origin={origin}
                  destination={destination}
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
                className={`${
                  origin?.name && destination?.name ? styles.btn : styles.disabled
                }`}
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
