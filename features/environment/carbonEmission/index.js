import { useEffect, useState } from "react"
import DropDownSearch from "../../../components/inputs/dropDownSearch"
import SelectMode from "../../affordability/components/selectMode"
import { getAllArea, liveTraffic } from "../../../api"
import Image from "next/image"
import NavItem from "../../../components/navitem"
import SwitchButton from "../../../components/inputs/switchButton"
import TrendCarbonEmission from "../trendCarbonEmission"
import ForecastingCarbonEmisson from "../forecastingCarbonEmission"
import { DropDown } from "../../../components/inputs/dropdown"
import MapEnvironment from "../mapEnvironment"
import { GetOpenSummary } from "./openSummary"
import { ModalCompare } from "./modal"

const CarbonEmission = () => {
  const [openSummary, setOpenSummary] = useState(true)
  const [isOpenLayer1, setIsOpenLayer1] = useState(false)
  const [isOpenLayer1Modal, setIsOpenLayer1Modal] = useState(false)
  const [isOpenLayer2, setIsOpenLayer2] = useState(false)
  const [data, setData] = useState([])
  const transportData = [
    "Public Transport",
    "Ride Hailing Car",
    "Ride Hailing Motorcycle",
    "Private Car",
    "Private Motorcycle",
  ]
  const [layer1, setLayer1] = useState("")
  const [layer2, setLayer2] = useState("")
  const [mode1, setMode1] = useState(transportData[0])
  const [mode2, setMode2] = useState(transportData[0])
  const menuList = ["Trend", "Forecasting"]
  const [pos, setPos] = useState(0)
  const [posFilter, setPosFilter] = useState(0)

  async function getData() {
    try {
      const temp = await getAllArea("Jakarta")
      setData(temp.WADMKD.names)
    } catch (err) {
      console.log(err)
    }
  }

  async function getData2() {
    try {
      const temp = await liveTraffic()
      setData([...new Set(temp.features.map((a) => a.properties.Route_Name))])
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    // getData()
    getData2()
  }, [])

  function handleOpenOrigin1() {
    setIsOpenLayer1(!isOpenLayer1)
  }

  function handleOpenOrigin1Modal() {
    setIsOpenLayer1Modal(!isOpenLayer1Modal)
  }

  function handleCloseDropDown1() {
    setOpenSummary(true)
    setIsOpenLayer1(false)
  }

  function handleCloseDropDown1Modal() {
    setIsOpenLayer1Modal(false)
  }

  function handleOpenOrigin2() {
    setIsOpenLayer2(!isOpenLayer2)
  }

  function handleCloseDropDown2() {
    setIsOpenLayer2(false)
  }

  return (
    <div>
      <GetOpenSummary
        isOpenLayer1={isOpenLayer1}
        isOpenLayer1Modal={isOpenLayer1Modal}
        isOpenLayer2={isOpenLayer2}
        handleOpenOrigin1={handleOpenOrigin1}
        handleOpenOrigin1Modal={handleOpenOrigin1Modal}
        handleOpenOrigin2={handleOpenOrigin2}
        handleCloseDropDown1={handleCloseDropDown1}
        handleCloseDropDown1Modal={handleCloseDropDown1Modal}
        handleCloseDropDown2={handleCloseDropDown2}
        data={data}
        layer1={layer1}
        setLayer1={setLayer1}
        layer2={layer2}
        setLayer2={setLayer2}
        mode1={mode1}
        mode2={mode2}
        setMode1={setMode1}
        setMode2={setMode2}
        transportData={transportData}
        menuList={menuList}
        pos={pos}
        setPos={setPos}
        setOpenSummary={setOpenSummary}
        openSummary={openSummary}
      />
    </div>
  )
}

export default CarbonEmission
