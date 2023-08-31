import React, { useEffect } from "react";
import { Wrapper } from "./element";
// import DropDownSearch from "../../../../components/inputs/dropDownSearch";
import { useState } from "react";
import DropDownSearch from "../dropDownSearch";

const SearchControlMap = ({ data, positionTop, selectedData, setSelectedData }) => {
  const [isOpen, setIsOpen] = useState(false);
  // const [selectedData, setSelectedData] = useState("");
  useEffect(() => {
    console.log("DATA", data)
  }, [data])

  useEffect(() => {
    console.log("selectedData", selectedData)
  }, [selectedData])
  return (
    <Wrapper positionTop={positionTop}>
      <DropDownSearch
        icon={"/icons/searchIcon.svg"}
        isOpen={isOpen}
        handleOpen={() => {
          setIsOpen(!isOpen);
        }}
        handleClose={() => {
          setIsOpen(false);
        }}
        listData={data}
        label="Location"
        data={selectedData}
        setData={setSelectedData}
      />
    </Wrapper>
  );
};

export default SearchControlMap;
