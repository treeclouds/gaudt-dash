import { useEffect, useState } from "react"
import { MultiSelect } from "react-multi-select-component"
import styles from "./filterDashboard.module.css"
const dataAPI = [
  { label: "All Road", value: "grapes" },
  { label: "Search Road", value: "mango" },
  { label: "Strawberry", value: "strawberry" },
]
export const FilterDashboard = ({ filter, setFilter }) => {
  const [getData, setGetData] = useState([])

  // Call API for get All Filter values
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
          console.log(getloc)
        }
      } catch (error) {
        console.log("eroor di", error)
      }
    }
    fetchData()
  }, [])

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.box}`}>
        <div className={`${styles.label}`}>Layer</div>
        <div className={`${styles.filter}`}>
          <MultiSelect
            options={getData}
            value={filter !== [] ? filter : {}}
            onChange={setFilter}
            required={true}
          />
        </div>
      </div>
      <div className={`${styles.rightText}`}>
        26 roads selected in Jakarta Area
      </div>
    </div>
  )
}
