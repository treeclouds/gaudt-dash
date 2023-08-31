import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./modalCompareMap.module.css";
import DropDownSearch from "../dropDownSearch";
import SelectMode from "../selectMode";
import { DropDown } from "../../../../components/inputs/dropdown";

const ModalCompareMap = ({
  setOpenModal,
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
  listData,
}) => {
  const [data, setData] = useState([]);

  const transportData = [
    "Public Transport",
    "Ride Hailing Car",
    "Ride Hailing Motorcycle",
    "Private Car",
    "Private Motorcycle",
  ];

  // Variable Accordion
  const [openLayer1, setOpenLayer1] = useState(true);
  const [openLayer2, setOpenLayer2] = useState(false);

  const [openOrigin1, setOpenOrigin1] = useState(false);
  const [tempOrigin1, setTempOrigin1] = useState(origin?.properties?.WADMKD);
  const [openDestination1, setOpenDestination1] = useState(false);
  const [tempDestination1, setTempDestination1] = useState(
    destination?.properties?.WADMKD
  );
  // const [openMode1, setOpenMode1] = useState(false);
  // const [mode1, setMode1] = useState(transportData[0]);

  const [openOrigin2, setOpenOrigin2] = useState(false);
  const [tempOrigin2, setTempOrigin2] = useState(origin2?.properties?.WADMKD);
  const [openDestination2, setOpenDestination2] = useState(false);
  const [tempDestination2, setTempDestination2] = useState(
    destination2?.properties?.WADMKD
  );
  // const [openMode2, setOpenMode2] = useState(false);
  // const [mode2, setMode2] = useState(transportData[0]);
 
  useEffect(() => {
    setTempOrigin1(origin);
    setTempDestination1(destination);
  }, [origin, destination]);

  function handleApply() {
    // Dummy Data
    let temp = tempOrigin1;
    temp["longitude"] = tempOrigin1.centroid.lng;
    temp["latitude"] = tempOrigin1.centroid.lat;

    let temp2 = tempOrigin2;
    temp2["longitude"] = tempOrigin2.centroid.lng;
    temp2["latitude"] = tempOrigin2.centroid.lat;

    let tempD;
    if (tempDestination1) {
      tempD = tempDestination1;
      tempD["longitude"] = tempDestination1.centroid.lng;
      tempD["latitude"] = tempDestination1.centroid.lat;
    } else {
      tempD = null;
    }

    let tempD2;
    if (tempDestination2) {
      tempD2 = tempDestination2;
      tempD2["longitude"] = tempDestination2.centroid.lng;
      tempD2["latitude"] = tempDestination2.centroid.lat;
    } else {
      tempD2 = null;
    }
    // const coordinate = tempOrigin1.centroid
    // let temp = tempOrigin1;

    // temp["longitude"] = coordinate.lng;
    // temp["latitude"] = coordinate.lat;
    
    // const coordinate2 = tempOrigin2.centroid
    // let temp2 = tempOrigin2;
    // temp2["longitude"] = coordinate2.lng;
    // temp2["latitude"] = coordinate2.lat;
    // let tempD;
    // if (tempDestination1) {
    //   const coordinate2 = tempDestination1.centroid
    //   tempD = tempDestination1;
    //   tempD["longitude"] = coordinate2.lng;
    //   tempD["latitude"] = coordinate2.lat;
    // } else {
    //   tempD = null;
    // }

    // let tempD2;
    // if (tempDestination1) {
    //   const coordinate2 = tempDestination2.centroid
    //   tempD2 = tempDestination2;
    //   tempD2["longitude"] = coordinate2.lng;
    //   tempD2["latitude"] = coordinate2.lat;
    // } else {
    //   tempD2 = null;
    // }
    setOrigin(temp);
    setDestination(tempD);
    setOrigin2(temp2);
    setDestination2(tempD2);
    setOpenModal(false);
    setIsCompare(true);
  }

  return (
    <div className={`${styles.modalCompare}`}>
      <div
        className={`${styles.modalContent}`}
      >
        <div className={`${styles.modalHeader}`}>Compare Map</div>
        {/* Accordion 1*/}
        <div>
          <div
            className={`${styles.accordion}`}
            onClick={() => {
              setOpenLayer1(!openLayer1);
            }}
          >
            Layer 1
            <div className={`${styles.image}`}>
              {openLayer1 ? (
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
          {openLayer1 ? (
            <div className={`${styles.accordionContent}`}>
              <div className={`${styles.filterContent}`}>
                <div className={`${styles.filterSearch}`}>
                  <div className={`${styles.label}`}>Origin</div>
                  <DropDownSearch
                    isOpen={openOrigin1}
                    handleOpen={() => {
                      setOpenOrigin1(!openOrigin1);
                    }}
                    handleClose={() => {
                      setOpenOrigin1(false);
                    }}
                    data={tempOrigin1}
                    listData={listData}
                    label="Origin"
                    setData={setTempOrigin1}
                  />
                </div>
                <div className={`${styles.filterSearch}`}>
                  <div className={`${styles.label}`}>Destination</div>
                  <DropDownSearch
                    isOpen={openDestination1}
                    handleOpen={() => {
                      setOpenDestination1(!openDestination1);
                    }}
                    handleClose={() => {
                      setOpenDestination1(false);
                    }}
                    listData={listData}
                    data={tempDestination1}
                    label="Destination"
                    setData={setTempDestination1}
                  />
                </div>
              </div>
              <div className={`${styles.filterContent}`}>
                <div className={`${styles.filterSearch}`}>
                  <div className={`${styles.label}`}>Mode Choices</div>
                  <DropDown
                    name={transport}
                    items={transportData}
                    setValue={setTransport}
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Accordion 2 */}
        <div>
          <div
            className={`${styles.accordion2}`}
            onClick={() => {
              setOpenLayer2(!openLayer2);
            }}
          >
            Layer 2
            <div className={`${styles.image}`}>
              {openLayer2 ? (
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
          {openLayer2 ? (
            <div className={`${styles.accordionContent2}`}>
              <div className={`${styles.filterContent}`}>
                <div className={`${styles.filterSearch}`}>
                  <div className={`${styles.label}`}>Origin</div>
                  <DropDownSearch
                    isOpen={openOrigin2}
                    handleOpen={() => {
                      setOpenOrigin2(!openOrigin2);
                    }}
                    handleClose={() => {
                      setOpenOrigin2(false);
                    }}
                    listData={listData}
                    label="Origin"
                    data={tempOrigin2}
                    setData={setTempOrigin2}
                  />
                </div>
                <div className={`${styles.filterSearch}`}>
                  <div className={`${styles.label}`}>Destination</div>
                  <DropDownSearch
                    isOpen={openDestination2}
                    handleOpen={() => {
                      setOpenDestination2(!openDestination2);
                    }}
                    handleClose={() => {
                      setOpenDestination2(false);
                    }}
                    listData={listData}
                    label="Destination"
                    data={tempDestination2}
                    setData={setTempDestination2}
                  />
                </div>
              </div>
              <div className={`${styles.filterContent}`}>
                <div className={`${styles.filterSearch}`}>
                  <div className={`${styles.label}`}>Mode Choices</div>
                  <DropDown
                    name={transport2}
                    items={transportData}
                    setValue={setTransport2}
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className={`${styles.modalAction}`}>
          <div
            className={`${styles.btnCancel}`}
            onClick={() => {
              setOpenModal(false);
            }}
          >
            Cancel
          </div>
          {tempOrigin1 &&
          tempOrigin2 &&
          tempDestination1 &&
          tempDestination2 ? (
            <div
              className={`${styles.btnApply}`}
              onClick={() => {
                handleApply();
              }}
            >
              Apply
            </div>
          ) : (
            <div
              className={`${styles.btnDisabled}`}
            >
              Apply
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalCompareMap;
