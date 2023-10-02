import React from "react"
import styles from "./carbonEmission.module.css"
import DropDownSearch from "../../../components/inputs/dropDownSearch"
import { DropDown } from "../../../components/inputs/dropdown"
import MapEnvironment from "../mapEnvironment"
import TrendCarbonEmission from "../trendCarbonEmission"
import ForecastingCarbonEmission from "../forecastingCarbonEmission"
import Image from "next/image"
import { useEffect } from "react"
import { useState } from "react"
import { ModalCompare } from "./modal"
import { useSetRecoilState } from "recoil"
import {
  timeenvHour1,
  timeenvHour2,
  timeenvMonth1,
  timeenvMonth2,
  timeenvWeek1,
  timeenvWeek2,
} from "../atom"

export const GetOpenSummary = ({
  isOpenLayer1,
  isOpenLayer1Modal,
  isOpenLayer2,
  handleOpenOrigin1,
  handleOpenOrigin1Modal,
  handleCloseDropDown1,
  handleCloseDropDown1Modal,
  handleOpenOrigin2,
  handleCloseDropDown2,
  data,
  layer1,
  setLayer1,
  layer2,
  setLayer2,
  mode1,
  mode2,
  setMode1,
  setMode2,
  transportData,
  menuList,
  pos,
  setPos,
  setOpenSummary,
  openSummary,
}) => {
  const [isCompareSummary, setIsCompareSummary] = useState(false)
  const [visible, setvisible] = useState(false)
  const setHour1 = useSetRecoilState(timeenvHour1)
  const setHour2 = useSetRecoilState(timeenvHour2)
  const setWeek1 = useSetRecoilState(timeenvWeek1)
  const setWeek2 = useSetRecoilState(timeenvWeek2)
  const setMonth1 = useSetRecoilState(timeenvMonth1)
  const setMonth2 = useSetRecoilState(timeenvMonth2)
  useEffect(() => {
    // setLayer1(data[0])
  }, [data, layer1, layer2])

  return (
    <div>
      {openSummary ? (
        <div className={`${styles.container}`}>
          <ModalCompare
            isOpenLayer1={isOpenLayer1Modal}
            handleOpenOrigin1={handleOpenOrigin1Modal}
            handleCloseDropDown1={handleCloseDropDown1Modal}
            data={data}
            label="Origin"
            setLayer1={setLayer1}
            layer1={layer1}
            isCompareSummary={isCompareSummary}
            setIsCompareSummary={setIsCompareSummary}
            visible={visible}
            setvisible={setvisible}
            isOpenLayer2={isOpenLayer2}
            handleOpenOrigin2={handleOpenOrigin2}
            handleCloseDropDown2={handleCloseDropDown2}
            setLayer2={setLayer2}
            layer2={layer2}
          />
          <div className={`${styles.main}`}>
            <div className={`${styles.filterContainer}`}>
              <div className={`${styles.labelFilter}`}>Layer</div>
              <div className={`${styles.filterSplit}`}>
                <DropDownSearch
                  isOpen={isOpenLayer1}
                  handleOpen={handleOpenOrigin1}
                  handleClose={handleCloseDropDown1}
                  listData={data}
                  label="Origin"
                  setData={setLayer1}
                  data={layer1}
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
                onClick={() => {
                  function stillCompare() {
                    setLayer1(localStorage.getItem("layer2"))
                    setIsCompareSummary(false)
                    setLayer2()
                  }

                  function dontCompare() {
                    setOpenSummary(false)
                    setLayer1()
                    setLayer2()
                    setHour1()
                    setWeek1()
                    setMonth1()
                    setHour2()
                    setWeek2()
                    setMonth2()
                  }
                  isCompareSummary ? stillCompare() : dontCompare()

                  // console.log(layer2)
                  // setOpenSummary(false)
                }}
              >
                <Image
                  alt="/icons/cancel.svg"
                  src={"/icons/cancel.svg"}
                  width={10}
                  height={10}
                  onClick={() => {}}
                />
              </div>
            </div>

            <div
              className={`${
                isCompareSummary ? styles.mapCompared : styles.map
              }`}
            >
              <MapEnvironment layers={layer1} get="layer1" openSummary={true} />
            </div>
            {isCompareSummary ? (
              <>
                <div className={`${styles.filterContainer}`}>
                  <div className={`${styles.labelFilter}`}>Layer</div>
                  <div className={`${styles.filterSplit}`}>
                    <DropDownSearch
                      isOpen={isOpenLayer2}
                      handleOpen={handleOpenOrigin2}
                      handleClose={handleCloseDropDown2}
                      listData={data}
                      label="Origin"
                      setData={setLayer2}
                      data={layer2}
                      compared={true}
                    />
                  </div>
                  <div className={`${styles.filterSplit}`}>
                    <DropDown
                      name={mode2}
                      items={transportData}
                      setValue={setMode2}
                    />
                  </div>
                  <div
                    className={`${styles.btn}`}
                    onClick={() => {
                      setIsCompareSummary(false)
                      setLayer2()
                      // setOpenSummary(false)
                    }}
                  >
                    <Image
                      alt="/icons/cancel.svg"
                      src={"/icons/cancel.svg"}
                      width={10}
                      height={10}
                    />
                  </div>
                </div>
                <div className={`${styles.mapCompared}`}>
                  <MapEnvironment
                    layers={layer2}
                    get="layer1"
                    openSummary={true}
                  />
                </div>
              </>
            ) : (
              <></>
            )}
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
                {isCompareSummary ? (
                  <div
                    className={`${styles.btnCompare2}`}
                    onClick={() => {
                      setvisible(true)
                    }}
                  />
                ) : (
                  <div
                    className={`${styles.btnCompare}`}
                    onClick={() => {
                      setvisible(true)
                    }}
                  >
                    Compare Summary
                  </div>
                )}
              </div>
            </div>
            <div className={`${styles.desc}`}>
              <div className={`${styles.titelDesc}`}>
                {layer1}
                <div className={`${styles.valueDesc}`}>500m2</div>
              </div>
              {layer1} carbon emissions has a modest annual growth rate of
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
                <TrendCarbonEmission
                  layer1={layer1}
                  layer2={layer2}
                  isCompareSummary={isCompareSummary}
                />
              ) : (
                <ForecastingCarbonEmission
                  layer1={layer1}
                  layer2={layer2}
                  isCompareSummary={isCompareSummary}
                />
              )}
            </div>
          </div>
        </div>
      ) : (
        // If Open Summary is False
        <div>
          <div className={`${styles.filterContainer2}`}>
            <div className={`${styles.labelFilter}`}>Layer</div>
            <div className={`${styles.filter}`}>
              <DropDownSearch
                isOpen={isOpenLayer1}
                handleOpen={handleOpenOrigin1}
                handleClose={handleCloseDropDown1}
                listData={data}
                label="Origin"
                setData={setLayer1}
                setLayer={setLayer1}
                layer={layer1}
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

          <div className={`${styles.map}`}>
            <MapEnvironment />
          </div>
        </div>
      )}
    </div>
  )
}
