import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./modalCompareMap.module.css";
import DropDownSearch from "../../../../components/inputs/dropDownSearch";
import SelectMode from "../selectMode";
import { DropDown } from "../../../../components/inputs/dropdown";

const ModalCompareMap = ({
  setOpenModal,
  setIsCompare,
  origin1,
  setOrigin1,
  destination1,
  setDestination1,
  origin2,
  setOrigin2,
  destination2,
  setDestination2,
  transport,
  setTransport,
  transport2,
  setTransport2,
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
  const [tempOrigin1, setTempOrigin1] = useState(origin1?.WADMKD);
  const [openDestination1, setOpenDestination1] = useState(false);
  const [tempDestination1, setTempDestination1] = useState(destination1?.WADMKD);
  // const [openMode1, setOpenMode1] = useState(false);
  // const [mode1, setMode1] = useState(transportData[0]);

  const [openOrigin2, setOpenOrigin2] = useState(false);
  const [tempOrigin2, setTempOrigin2] = useState(origin2?.WADMKD);
  const [openDestination2, setOpenDestination2] = useState(false);
  const [tempDestination2, setTempDestination2] = useState(destination2?.WADMKD);
  // const [openMode2, setOpenMode2] = useState(false);
  // const [mode2, setMode2] = useState(transportData[0]);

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
  }, [origin1, destination1]);


  function handleApply() {
    // Dummy Data
    let dummyData = 
    {
      longitude: 106.8456,
      latitude: -6.2088,
      zoom: 12,
    }
    setOrigin1({...dummyData, WADMKD: tempOrigin1})
    setDestination1({...dummyData, WADMKD: tempDestination1})
    setOrigin2({...dummyData, WADMKD: tempOrigin1})
    setDestination2({...dummyData, WADMKD: tempDestination2})
    setOpenModal(false);
    setIsCompare(true);
  }


  return (
    <div className={`${styles.modalCompare}`}>
      <div
        className={`${styles.modalContent}`}
        onClick={() => {
          //   setOpenModal(false);
        }}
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
                    listData={data}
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
                    listData={data}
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
                    listData={data}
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
                    listData={data}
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
          <div
            className={`${styles.btnApply}`}
            onClick={() => {
              handleApply()
            }}
          >
            Apply
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalCompareMap;
