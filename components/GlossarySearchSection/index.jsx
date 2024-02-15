import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { Wrapper, PopularSection, PopularItem } from "./element";
import InputAdornment from "@mui/material/InputAdornment";
const Search = ({ setSearchTerm, searchTerm, setOpen, list, title }) => {
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };
  const popularSearch = list.filter(item => item.count === 1);
    console.log(popularSearch)
  return (
    <Wrapper>
      <div style={{ float: "right", cursor: "pointer" }}>
        <ClearIcon onClick={() => setOpen(false)} />
      </div>
      <h2 className="t20-semibold">
       {title}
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

      <PopularSection style={{ overflow:"hidden" }}>
        {popularSearch.map((val, index) => {
          return (
            <div key={index}>
              <PopularItem onClick={() => setSearchTerm(val.title)}>{val.title}</PopularItem>
            </div>
          );
        })}
      </PopularSection>
    </Wrapper>
  );
};

export default Search;
