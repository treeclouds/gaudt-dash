import { useState } from "react";
import WeeklyDatePicker from "../../daterange/weekly";
import ReactEcharts from "echarts-for-react"

import {
  Body,
  Box,
  ChartsContainer,
  Container,
  Content,
  DistributionContent,
  Divider,
  Filter,
  FilterComponent,
  Header,
  PesonaContainer,
} from "./element";
import Image from "next/image";
import CardChart from "../../CardChart";
import { DropDown } from "../../inputs/dropdown";
import { dwellBreakdown, dwellMedian, listdwellAscDsc, listdwellBreakdown } from "./dwellTime";
import { TransferFlowBreakdown, TransferFlowMedian, listTranferFlowAscDsc, listTranferFlowBreakdown, listTranferFlowBreakdownSt } from "./TransferFlow";


const option = {
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        data: [
          120,
          {
            value: 200,
            itemStyle: {
              color: '#a90000'
            }
          },
          150,
          80,
          70,
          110,
          130
        ],
        type: 'bar'
      }
    ]
};
  
const listCluster = ["Cluster 1", "Cluster 2", "Cluster 3"];
const InfrastructurePlanning = () => {
  const [selectedWeekly, setSelectedWeekly] = useState();
  const [cluster, setCluster] = useState();
  const [dwellBreakdownVal, setdwellBreakdownVal] = useState();
  const [dwellAscDsc, setdwellAscDsc] = useState();
  const [TranferFlowBreakdownVal, setTranferFlowBreakdownVal] = useState();
  const [TranferFlowBreakdownSt, setTranferFlowBreakdownSt] = useState();
  const [TranferFlowBreakdownAscDsc, setTranferFlowBreakdownAscDsc] = useState();

  return (
    <Container>
         <FilterComponent>
        <Filter>
          <div className="t14-medium">Layer</div>
          <div style={{ position: "relative" }}>
            <WeeklyDatePicker
              value={selectedWeekly}
              setValue={setSelectedWeekly}
            />
          </div>
        </Filter>
          </FilterComponent>
          <Body style={{height:901, display:"flex"}}>
              <Box height={"840px"} width={"100%"} >
                  <div style={{fontSize:"18px", fontWeight:"bold" , marginBottom:20}}>
                  Dwell Time Analysis <Image src={"/icons/dots.svg"} alt={"/icons/dots.svg"} height={25} width={25}/>
                  </div>
              <Box height={"100%"} width={"100%"} style={{border:"1px solid #E4E7EC", backgroundColor:"white",borderRadius:10}}>
              <div style={{fontSize:"16px", fontWeight:"bold" }}>
                          Median
                              </div>
                          <div style={{height:350}}>
                          <ReactEcharts
                          style={{ margin: 0, padding: 0, width: "100%", height: "100%" }}
                          option={dwellMedian}
                          />
                  </div>
              <div style={{fontSize:"16px", fontWeight:"bold" }}>
              Breakdown By:             
                      </div>
                      <div style={{display:"flex", gap:16}}>
                      <div style={{marginTop:10, width:202}}>
                      <DropDown
                        name={dwellBreakdownVal}
                        items={listdwellBreakdown}
                        setValue={setdwellBreakdownVal}
                      />
                          </div>
                <div style={{marginTop:10, width:202}}>
                      <DropDown
                        name={dwellAscDsc}
                        items={listdwellAscDsc}
                        setValue={setdwellAscDsc}
                      />
                      </div>
</div>
                          <div style={{height:350}}>
                          <ReactEcharts
                          style={{ margin: 0, padding: 0, width: "100%", height: "100%" }}
                          option={dwellBreakdown}
                          />
                  </div>
                      
                  </Box>
            </Box>
              <Box height={"840px"} width={"100%"} >
                  <div style={{fontSize:"18px", fontWeight:"bold" , marginBottom:20}}>
                  Transfer Flow Rate Analysis <Image src={"/icons/dots.svg"} alt={"/icons/dots.svg"} height={25} width={25}/>
                  </div>
              <Box height={"100%"} width={"100%"} style={{border:"1px solid #E4E7EC", backgroundColor:"white",borderRadius:10}}>
              <div style={{fontSize:"16px", fontWeight:"bold" }}>
                          Median
                              </div>
                          <div style={{height:350}}>
                          <ReactEcharts
                          style={{ margin: 0, padding: 0, width: "100%", height: "100%" }}
                          option={TransferFlowMedian}
                          />
            </div>
              <div style={{fontSize:"16px", fontWeight:"bold" }}>
              Breakdown By:
                      </div>
                      <div style={{display:"flex", gap:16}}>
                      <div style={{marginTop:10, width:202}}>
                      <DropDown
                        name={TranferFlowBreakdownVal}
                        items={listTranferFlowBreakdown}
                        setValue={setTranferFlowBreakdownVal}
                      />
                          </div>
                <div style={{marginTop:10, width:202}}>
                      <DropDown
                        name={TranferFlowBreakdownSt}
                        items={listTranferFlowBreakdownSt}
                        setValue={setTranferFlowBreakdownSt}
                      />
                      </div>
                <div style={{marginTop:10, width:202}}>
                      <DropDown
                        name={TranferFlowBreakdownAscDsc}
                        items={listTranferFlowAscDsc}
                        setValue={setTranferFlowBreakdownAscDsc}
                      />
                      </div>
</div>
                          <div style={{height:350}}>
                          <ReactEcharts
                          style={{ margin: 0, padding: 0, width: "100%", height: "100%" }}
                          option={TransferFlowBreakdown}
                          />
            </div>
                      
                  </Box>
            </Box>
          </Body>
    </Container>
  );
};

export default InfrastructurePlanning;


