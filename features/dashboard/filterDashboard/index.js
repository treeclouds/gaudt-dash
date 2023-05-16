import Image from "next/image";
import { useEffect, useState } from "react";
import { MultiSelect } from "react-multi-select-component";
import { routedum } from "../../../dummy/routedum";
import { useLocalStorage } from "./useLocalStorage";

var route = [];

const overrideStrings = {
  allItemsAreSelected: "All Road",
  search: "Search Road",
  selectAll: "All Road",
  selectAllFiltered: "All Road (Filtered)",
  selectSomeItems: "DKI Jakarta Area",
};



export const FilterDashboard = () => {
  const [selected, setSelected] = useState(['jalan']);
  // const [selecteda, setSelecteda] = useLocalStorage("roadselected", "dark");

  route = [];
  for (let i = 0; i < Object.keys(routedum().features).length; i++) {
    route.push({
      label: routedum().features[i].properties.Route_Name,
      value: routedum().features[i].properties.Route_Name,
    });
  }
  useEffect(() => {
    localStorage.setItem("roadselected", JSON.stringify(selected));

    const items = localStorage.getItem('roadselected');

  },[selected]);


  return (
    <div className="border-bottom py-3 ps-3 pe-0  d-flex justify-content-between ">
      <div className="d-flex justify-content-between">
        <div className="me-3 my-2">Data Layer</div>
        <div className="me-1 border rounded shadow-sm p-2 px-3 pt-1">
          <div className="d-flex  justify-content-center align-items-center mt-1">
            <Image
              alt="/icons/menu.svg"
              src={"/icons/location.png"}
              width={15}
              height={20}
              style={{ marginRight: 3 }}
            />
            <MultiSelect
              options={route}
              value={selected}
              onChange={setSelected}
              overrideStrings={overrideStrings}
              required={true}
            />
          </div>
          {/* <pre>{JSON.stringify(selected)}</pre> */}
        </div>
        <div className="me-1 border rounded shadow-sm  px-2">
          <div
            className="d-flex  justify-content-center "
            style={{ fontSize: 24 }}
          >
            +
          </div>
        </div>
      </div>
      <div className="me-3 my-2">
        <span className="fw-bolder">26 roads selected</span> in Jakarta Area
      </div>
    </div>
  );
};
