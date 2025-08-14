import { useEffect, useState } from "react";
import { MultiSelect } from "react-multi-select-component";
import styles from "./filterDashboard.module.css";
import { fetchData2 } from "../../../api";
// import { MultipleSelect } from "../../inputs/multipleSelect";
import DropDownSearch from "../../inputs/dropDownSearch";
import Filter from "../components/layer";
import { useSharedState } from "../../../context/SharedStateContext";
const dataAPI = [
  { label: "All Road", value: "grapes" },
  { label: "Search Road", value: "mango" },
  { label: "Strawberry", value: "strawberry" },
];
export const FilterDashboard = ({
  setCount,
  filter,
  setFilter,
  dashboard,
  allRoads,
  setAllRoads,
  count,
}) => {
  const [getData, setGetData] = useState([]);
  const [isOpenLayer, setIsOpenLayer] = useState(false);
  const [filteredData, setFilteredData] = useState([]);
  // Call API for get All Filter values
  const { sharedValue, cityDetail } = useSharedState();
  function handleOpenLayer() {
    setIsOpenLayer(!isOpenLayer);
  }

  function handleCloseLayer() {
    setIsOpenLayer(false);
  }

  async function getLiveTraffic() {
    try {
      const data = await fetchData2(sharedValue);
      setGetData(data);
      setFilter([data[0]]);
    } catch (error) {}
  }
  useEffect(() => {
    try {
      getLiveTraffic();
    } catch (error) {}
  }, [sharedValue]);

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.box}`}>
        <div className={`${styles.label}`}>Filter</div>
        <div className={`${styles.filter}`}>
          <Filter
            setCount={setCount}
            options={getData}
            value={filter}
            setValue={setFilter}
            count={count}
          />
        </div>
      </div>
      <div className={`${styles.rightText}`}>
        {filter.length > 1
          ? filter[1].value
          : filter.length > 0
          ? filter[0].value
          : "no road"}{" "}
        selected in {cityDetail?.name || "Unknown"} Area
      </div>
    </div>
  );
};
