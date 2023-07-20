import React from "react";
import { Wrapper } from "./element";

const GlossaryList = ({ list }) => {
  const sortedArray = list.sort((a, b) => {
    const nameA = a.title.toLowerCase();
    const nameB = b.title.toLowerCase();

    if (nameA < nameB) return -1;
    if (nameA > nameB) return 1;
    return 0;
  });
  const groupedEntries = sortedArray.reduce((acc, entry) => {
    const firstLetter = entry.title[0].toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(entry);
    return acc;
  }, {});
  return (
    <Wrapper>
      {Object.keys(groupedEntries).map((val) => {
        return (
          <div key={val}>
            <h1>{val}</h1>
            {groupedEntries[val].map((val, index) => {
              return (
                <div key={index} className="card-section">
                  <p className="t16-bold">{val.title} </p>
                  <p className="t14-regular">{val.description}</p>
                </div>
              );
            })}
          </div>
        );
      })}
    </Wrapper>
  );
};

export default GlossaryList;
