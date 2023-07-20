import React, { useState } from "react";
import { Calendar as CalenderTC } from "react-multi-date-picker";
import { Navbar } from "../../components/navbar";
import { WrapperCalender } from "./_element";
import DateObject from "react-date-object";

const Calender = () => {
  const [selectedDates, setSelectedDates] = React.useState(null);
  const [selectYear, setSelectedYear] = React.useState(null);
  const [value, setValues] = useState([
    new DateObject(),
    new DateObject().add(7, "days")
  ])
  const handleRange = (val)=>{
    setValues(val)
  }
  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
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
            weekDays={weekDays}
          />
          Date selected :   {value.length > 1 &&`${value[0].format()} to ${value[1].format()}`  }
         
        </div>

        <div>
          <p>Type Calender</p>
          <CalenderTC
            className="tc-custom"
            value={selectedDates}
            onChange={setSelectedDates}
            weekDays={weekDays}
          />
           Date selected : {selectedDates && selectedDates.format()}
        </div>
      </WrapperCalender>
    </div>
  );
};

export default Calender;
