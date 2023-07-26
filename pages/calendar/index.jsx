import React, { useState } from "react";
import { Calendar as CalenderTC } from "react-multi-date-picker";
import { Navbar } from "../../components/navbar";
import { WrapperCalender } from "../../components/Calendar/calenderStyle";
//ini baca documentation punya multi date picker.. mungkin pakai moment atau new Date() biasa juga bisa... (MUNGKIN)
import DateObject from "react-date-object"; 
import DailyDatePicker from "../../components/daterange/daily";

const Calender = () => {
  const [selectedDates, setSelectedDates] = React.useState(null); //state untuk tanggal
  const [selectYear, setSelectedYear] = React.useState(null); //state untuk tahun
  const [value, setValues] = useState([ 
    new DateObject(),
    new DateObject().add(6, "days")
  ]) //state untuk range date 1 minggu
  const handleOnChange = (newValue) => { //function state 1 minggu 
    // If a date is selected, calculate the range and set the values
    if (newValue.length === 1) {
      const startDate = newValue[0];
      const endDate = new DateObject(startDate).add(6, "day"); 
      setValues([startDate, endDate]);
    } else {
      setValues(newValue);
    }
  };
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
            onChange={handleOnChange}
            range
            className="tc-custom"
            numberOfMonths={2}
            weekDays={weekDays}
            rangeHover
            hideMonthYearPicker
          />
          Date selected :   {value.length > 1 &&`All Dates between ${value[0].format()} and ${value[1].format()}`  }
         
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
        <div style={{width: '260px', height: '50px', position: 'relative', marginLeft:'200px'}}>
          <DailyDatePicker value={value}/>
        </div>
      </WrapperCalender>
    </div>
  );
};

export default Calender;
