import { useEffect, useState } from "react";
import styles from "./carbonEmission.module.css";
import DropDownSearch from "../../../components/inputs/dropDownSearch";
import SelectMode from "../../affordability/components/selectMode";
import { getAllArea } from "../../../api";
import Image from "next/image";
import NavItem from "../../../components/navitem";
import SwitchButton from "../../../components/inputs/switchButton";
import TrendCarbonEmission from "../trendCarbonEmission";
import ForecastingCarbonEmisson from "../forecastingCarbonEmission";
import { DropDown } from "../../../components/inputs/dropdown";

const CarbonEmission = () => {
  const [openSummary, setOpenSummary] = useState(true);
  const [isOpenLayer1, setIsOpenLayer1] = useState(false);
  const [openMode, setOpenMode] = useState(false);
  const [data, setData] = useState([]);
  const transportData = [
    "Public Transport",
    "Ride Hailing Car",
    "Ride Hailing Motorcycle",
    "Private Car",
    "Private Motorcycle",
  ];
  const [layer1, setLayer1] = useState("");
  const [mode1, setMode1] = useState(transportData[0]);
  const [destination, setDestination] = useState("");
  const menuList = ["Trend", "Forecasting"];
  const filter = ["Daily", "Weekly"];
  const [pos, setPos] = useState(0);
  const [posFilter, setPosFilter] = useState(0);

  async function getData() {
    const temp = await getAllArea("Jakarta");
    setData(temp.WADMKD.names);
  }

  useEffect(() => {
    getData();
  }, []);

  function handleOpenOrigin() {
    setIsOpenLayer1(!isOpenLayer1);
  }

  function handleCloseDropDown() {
    setIsOpenLayer1(false);
  }

  function handleModeOpen() {
    setOpenMode(!openMode);
    setIsOpenLayer1(false);
  }

  return (
    <div>
      {openSummary ? (
        // if Open Summary is True
        <div className={`${styles.container}`}>
          <div className={`${styles.main}`}>
            {/*  */}
            <div className={`${styles.filterContainer}`}>
              <div className={`${styles.labelFilter}`}>Layer</div>
              <div className={`${styles.filterSplit}`}>
                <DropDownSearch
                  isOpen={isOpenLayer1}
                  handleOpen={handleOpenOrigin}
                  handleClose={handleCloseDropDown}
                  listData={data}
                  label="Origin"
                  setData={setLayer1}
                />
              </div>
              <div className={`${styles.filterSplit}`}>
                <DropDown
                  name={mode1}
                  items={transportData}
                  setValue={setMode1}
                />
              </div>
              <div
                className={`${styles.btn}`}
                onClick={() => setOpenSummary(false)}
              >
                <Image
                  alt="/icons/cancel.svg"
                  src={"/icons/cancel.svg"}
                  width={10}
                  height={10}
                />
              </div>
            </div>
            <div className={`${styles.map}`}>
              <h1>Map</h1>
            </div>
          </div>
          <div className={`${styles.summaryContainer}`}>
            <div className={`${styles.summary}`}>
              <div className={`${styles.summaryBtn}`}>
                <div className={`${styles.labelSummary}`}>Summary</div>
                <Image
                  alt="/icons/options.svg"
                  src={"/icons/options.svg"}
                  width={20}
                  height={20}
                />
              </div>
              <div>
                <div className={`${styles.btnCompare}`}>Compare Summary</div>
              </div>
            </div>
            <div className={`${styles.desc}`}>
              <div className={`${styles.titelDesc}`}>
                Gelora
                <div className={`${styles.valueDesc}`}>500m2</div>
              </div>
              Gelora carbon emissions has a modest annual growth rate of
              approximately 2%. This upward trajectory indicates a concerning
              pattern of rising carbon emissions on the road. Urgent measures
              are required to curb this trend
            </div>
            <div className={`${styles.dateContainer}`}>
              <div className={`${styles.labelDate}`}>
                Trend and Forecasting Data
              </div>
              <div className={`${styles.dateUpdate}`}>
                Last Update 11:53 AM, 24 Apr 2023
              </div>
            </div>
            <div className={`${styles.switching}`}>
              {menuList.map((item, index) => (
                <div
                  className={`${styles.navItem}`}
                  key={index}
                  onClick={() => setPos(index)}
                >
                  <div
                    className={`${styles.barHeader}  ${
                      index === pos ? styles.active : styles.nonactive
                    }`}
                  >
                    <div className={`${styles.box} `}>
                      <div className={`${styles.label}`}>{item}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={`${styles.menuContent}`}>
              {/* Switch */}
              {pos === 0 ? (
                <TrendCarbonEmission />
              ) : (
                <ForecastingCarbonEmisson />
              )}
            </div>
          </div>
        </div>
      ) : (
        // If Open Summary is False
        <div>
          <div className={`${styles.filterContainer}`}>
            <div className={`${styles.labelFilter}`}>Layer</div>
            <div className={`${styles.filter}`}>
              <DropDownSearch
                isOpen={isOpenLayer1}
                handleOpen={handleOpenOrigin}
                handleClose={handleCloseDropDown}
                listData={data}
                label="Origin"
                setData={setLayer1}
              />
            </div>
            <div className={`${styles.filter}`}>
              <DropDown
                name={mode1}
                items={transportData}
                setValue={setMode1}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarbonEmission;
