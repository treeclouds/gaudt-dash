import 'bootstrap/dist/css/bootstrap.min.css';
import Layout from '../../components/layout/Layout';
import Head from 'next/head';
import ReactEcharts from "echarts-for-react";
import { dailyData, weeklyData } from './dummyData';
import { useState } from 'react';

export default function Example() {
    const [data, setData] = useState(dailyData); // Set initial data to weeklyData

    const option = {
      xAxis: {
        type: 'category',
        data: data.map((data) => data.date)
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          data: data.map((data) => data.value),
          type: 'bar'
        }
      ]
    };
    const style = {position: "absolute",
    left: "50%",
    transform: "translate(-50%, 0%)",
    }

    const handleDropdownChange = (event) => {
        const selectedOption = event.target.value;
        // Update data based on selected option
    
    
        if (selectedOption === "daily") {
          setData(dailyData);
        } else if (selectedOption === "weekly") {
          setData(weeklyData);
        }
      };

  return (
    <>
    <Head>
    </Head>
<Layout page="chart">
<div className='container' style={style}>
<div className="d-flex justify-content-between"> 
<div className="p-2  bg-danger ">
    <div style={{width:"40vh"}}>
<label htmlFor="filter">Filter: </label>
        <select id="filter" onChange={handleDropdownChange}>
          <option value="daily">Daily Data</option>
          <option value="weekly">Weekly Data</option>
        </select>
<ReactEcharts option={option} />
    </div>

</div>
<div className="p-2  bg-success">
<div style={{width:"40vh"}}>
<label htmlFor="filter">Filter: </label>
        <select id="filter" onChange={handleDropdownChange}>
          <option value="daily">Daily Data</option>
          <option value="weekly">Weekly Data</option>
        </select>
<ReactEcharts option={option} />
    </div>
</div>
<div className="p-2  bg-warning">
<div style={{width:"40vh"}}>
<label htmlFor="filter">Filter: </label>
        <select id="filter" onChange={handleDropdownChange}>
          <option value="daily">Daily Data</option>
          <option value="weekly">Weekly Data</option>
        </select>
<ReactEcharts option={option} />
    </div>
</div>
</div>
<br/>
<div className="d-flex justify-content-between"> 
<div className="p-2  bg-danger ">
    <div style={{width:"40vh"}}>
<label htmlFor="filter">Filter: </label>
        <select id="filter" onChange={handleDropdownChange}>
          <option value="daily">Daily Data</option>
          <option value="weekly">Weekly Data</option>
        </select>
<ReactEcharts option={option} />
    </div>

</div>
<div className="p-2  bg-success">
<div style={{width:"40vh"}}>
<label htmlFor="filter">Filter: </label>
        <select id="filter" onChange={handleDropdownChange}>
          <option value="daily">Daily Data</option>
          <option value="weekly">Weekly Data</option>
        </select>
<ReactEcharts option={option} />
    </div>
</div>
<div className="p-2  bg-warning">
<div style={{width:"40vh"}}>
<label htmlFor="filter">Filter: </label>
        <select id="filter" onChange={handleDropdownChange}>
          <option value="daily">Daily Data</option>
          <option value="weekly">Weekly Data</option>
        </select>
<ReactEcharts option={option} />
    </div>
</div>
</div>
</div>
</Layout>

    </>
  );
}
