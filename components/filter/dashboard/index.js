import { useEffect, useState } from "react"
import { MultiSelect } from "react-multi-select-component"
import style from "./filterDashboard.module.css"
const dataAPI = [
  { label: "All Road", value: "grapes" },
  { label: "Search Road", value: "mango" },
  { label: "Strawberry", value: "strawberry" },
]
export const FilterDashboard = ({ filter, setFilter }) => {
  const [getData, setGetData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          `http://api-dev.gaudt.com/tcnf/getlocations?city=Jakarta`
        )
        if (!res.ok) {
          throw new Error("Failed to fetch data")
        } else {
          const data = await res.json()
          const getloc = []
          data.locations.map((result) =>
            getloc.push({
              label: result.name,
              value: result.name,
              directions: result.directions,
            })
          )
          setGetData(getloc.filter((a) => a.directions !== "unknown"))
        }
      } catch (error) {
        console.log("eroor di", error)
      }
    }
    fetchData()
  }, [])
  return (
    <div className="border-bottom py-3 ps-3 pe-0  d-flex justify-content-between ">
      <div className="d-flex justify-content-between">
        <div className="me-3 my-2">Layer</div>
        <div>
          <MultiSelect
            className={`${style.box}`}
            options={getData}
            value={filter !== [] ? filter : {}}
            onChange={setFilter}
            required={true}
          />
        </div>
      </div>
      {filter.length > 0 ? (
        <div className="me-3 my-2">
          <span className="fw-bolder">
            {filter.length} {filter.length > 1 ? "roads" : "road"} selected
          </span>{" "}
          in Jakarta Area
        </div>
      ) : (
        <></>
      )}
    </div>
  )
}
