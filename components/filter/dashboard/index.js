import { useEffect, useState } from "react";
import { MultiSelect } from "react-multi-select-component"
import styles from "./filterDashboard.module.css";
import { liveTraffic } from "../../../api";
// import { MultipleSelect } from "../../inputs/multipleSelect";
import DropDownSearch from "../../inputs/dropDownSearch";
const dataAPI = [
  { label: "All Road", value: "grapes" },
  { label: "Search Road", value: "mango" },
  { label: "Strawberry", value: "strawberry" },
];
export const FilterDashboard = ({
  filter,
  setFilter,
  dashboard,
  allRoads,
  setAllRoads,
}) => {
  const [getData, setGetData] = useState([]);
  const [isOpenLayer, setIsOpenLayer] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  // Call API for get All Filter values
  
  function handleOpenLayer() {
    setIsOpenLayer(!isOpenLayer);
  }

  function handleCloseLayer() {
    setIsOpenLayer(false);
  }

  async function getLiveTraffic() {
   try {
    // const data = await liveTraffic();
    // const getloc = [];
    // data.features.map((a) =>
    //   getloc.push(a.properties.Route_Name)
    // );
    // console.log("Get Data", getloc)
    // setGetData(getloc);
    // setFilteredData(getloc);
    const data = await liveTraffic()
    const getloc = []
    data.features.map((a) =>
      getloc.push({
        label: a.properties.Route_Name,
        value: a.properties.Route_Name,
      })
    )
    setGetData(getloc)
   } catch (error) {
    console.log(error)
   }
  }
  useEffect(() => {
    try {
      getLiveTraffic();
      
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.box}`}>
        <div className={`${styles.label}`}>Layer</div>
        <div className={`${styles.filter}`}>
           {/* <DropDownSearch
            isOpen={isOpenLayer}
            handleOpen={handleOpenLayer}
            handleClose={handleCloseLayer}
            listData={getData}
            filteredData={filteredData}
            setFilteredData={setFilteredData}
            label="Select..."
            setData={setFilter}
          /> */}
          {/* <MultipleSelect
            options={getData}
            filter={filter}
            setFilter={setFilter}
          /> */}
          <MultiSelect
            hasSelectAll={false}
            options={getData}
            value={filter.length > 1 ? [filter[1]] : filter}
            onChange={(a) => {
              setFilter(a)
            }}
            required={true}
          />
        </div>
      </div>
      <div className={`${styles.rightText}`}>
          {filter.length > 1
            ? filter[1].value
            : filter.length > 0
            ? filter[0].value
            : "no road"}{" "}
          selected in Jakarta Area
        </div>
    </div>
  );
};
