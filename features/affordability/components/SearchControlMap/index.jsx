import React from "react";
import { Wrapper } from "./element";
import DropDownSearch from "../../../../components/inputs/dropDownSearch";
import { useState } from "react";

const SearchControlMap = ({ data, positionTop }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedData, setSelectedData] = useState("");
  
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
        label=""
        data={selectedData}
        setData={setSelectedData}
      />
    </Wrapper>
  );
};

export default SearchControlMap;
