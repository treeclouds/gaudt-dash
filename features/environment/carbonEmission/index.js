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
  const [openMode, setOpenMode] = useState(false)
  const [data, setData] = useState([])
  const transportData = [
    "Public Transport",
    "Ride Hailing Car",
    "Ride Hailing Motorcycle",
    "Private Car",
    "Private Motorcycle",
  ]
  const [layer1, setLayer1] = useState("")
  const [mode1, setMode1] = useState(transportData[0])
  const [destination, setDestination] = useState("")
  const menuList = ["Trend", "Forecasting"]
  const filter = ["Daily", "Weekly"]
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
      console.log(
        "data getData2",
        temp.features.map((a) => a.properties.Route_Name)
      )
      setData(temp.features.map((a) => a.properties.Route_Name))
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    // getData()
    getData2()
  }, [])

  function handleOpenOrigin() {
    setIsOpenLayer1(!isOpenLayer1)
  }

  function handleCloseDropDown() {
    console.log(layer1)
    setOpenSummary(true)
    setIsOpenLayer1(false)
  }

  function handleModeOpen() {
    setOpenMode(!openMode)
    setIsOpenLayer1(false)
  }

  return (
    <div>
      <GetOpenSummary
        isOpenLayer1={isOpenLayer1}
        handleOpenOrigin={handleOpenOrigin}
        handleCloseDropDown={handleCloseDropDown}
        data={data}
        setLayer1={setLayer1}
        mode1={mode1}
        transportData={transportData}
        setMode1={setMode1}
        menuList={menuList}
        pos={pos}
        setPos={setPos}
        setOpenSummary={setOpenSummary}
        layer1={layer1}
        openSummary={openSummary}
      />
    </div>
  )
}

export default CarbonEmission
