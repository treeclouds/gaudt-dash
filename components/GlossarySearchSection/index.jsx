import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { Wrapper, PopularSection, PopularItem } from "./element";
import InputAdornment from "@mui/material/InputAdornment";
const Search = ({ setSearchTerm, searchTerm, setOpen, list }) => {
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };
  const popularSearch = list?.map((val)=> val.title)?.slice(0,4)
  return (
    <Wrapper>
      <div style={{ float: "right", cursor: "pointer" }}>
        <ClearIcon onClick={() => setOpen(false)} />
      </div>
      <h2 className="t20-semibold">
        Transport Demand and Capacity Glossary Terms
      </h2>
      <p className="t14-regular">
        Discover all terms related to the product here
      </p>

      <TextField
        className="text-field"
        value={searchTerm}
        onChange={(e) => handleSearch(e)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        fullWidth
        placeholder="Find interesting words.."
      />
      <br />
      <br />

      <PopularSection>
        {popularSearch.map((val, index) => {
          return (
            <div key={index}>
              <PopularItem onClick={() => setSearchTerm(val)}>{val}</PopularItem>
            </div>
          );
        })}
      </PopularSection>
    </Wrapper>
  );
};

export default Search;
