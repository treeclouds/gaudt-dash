import React, { useState } from "react";
import { Calendar as CalenderTC } from "react-multi-date-picker";
import { Navbar } from "../../components/navbar";
import { WrapperCalender } from "./_element";

import moment from 'moment';
const Calender = () => {
  const [selectedDates, setSelectedDates] = React.useState(null);
  const [selectYear, setSelectedYear] = React.useState(null);
  const [value, setValues] = useState(null);

  return (
    <div>
      <Navbar />
      <WrapperCalender>
        <div>
          <p>Type Calender Pick Year</p>
          <CalenderTC
            value={selectYear}
            onChange={setSelectedYear}
            onlyYearPicker
            format="YYYY"
            className="tc-custom"

          />
          Year : {selectYear?.year}
        </div>
        <div>
          <p>Type Calender Date range</p>
          <CalenderTC
            value={value}
            onChange={setValues}
            range
            className="tc-custom"
            numberOfMonths={2}
          />
          {console.log(value)}
          Date selected :
          {value === null
            ? ""
            : `${value?.[0]?.day}-${value?.[0]?.month?.name}-${value?.[0]?.year} until ${value?.[1]?.day}-${value?.[1]?.month?.name}-${value?.[1]?.year}`}
        </div>

        <div>
          <p>Type Calender</p>
          <CalenderTC
            className="tc-custom"
            value={selectedDates}
            onChange={setSelectedDates}
          />
           Date selected : {selectedDates===null ?null : `${selectedDates?.day} ${selectedDates?.month?.name} ${selectedDates?.year}`}
        </div>
      </WrapperCalender>
    </div>
  );
};

export default Calender;
