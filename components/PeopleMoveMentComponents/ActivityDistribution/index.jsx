import { useState } from "react";
import WeeklyDatePicker from "../../daterange/weekly";
import {
  Body,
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

const dummyOption1 = {
  xAxis: {},
  yAxis: {},
  series: [
    {
      symbolSize: 20,
      data: [
        [10.0, 8.04],
        [8.07, 6.95],
        [13.0, 7.58],
        [9.05, 8.81],
        [11.0, 8.33],
        [14.0, 7.66],
        [13.4, 6.81],
        [10.0, 6.33],
        [14.0, 8.96],
        [12.5, 6.82],
        [9.15, 7.2],
        [11.5, 7.2],
        [3.03, 4.23],
        [12.2, 7.83],
        [2.02, 4.47],
        [1.05, 3.33],
        [4.05, 4.96],
        [6.03, 7.24],
        [12.0, 6.26],
        [12.0, 8.84],
        [7.08, 5.82],
        [5.02, 5.68],
      ],
      type: "scatter",
    },
  ],
};

const dummyOption2 = {
  yAxis: {
    type: "category",
    data: [
      "Cluster 1",
      "Cluster 2",
      "Cluster 3",
      "Cluster 4",
      "Cluster 5",
      "Cluster 6",
      "Cluster 7",
      "Cluster 8",
      "Cluster 9",
    ],
  },
  xAxis: {
    type: "value",
  },
  series: [
    {
      data: [100, 230, 300, 370, 410, 460, 500, 680, 720],
      type: "bar",
      showBackground: true,
      backgroundStyle: {
        color: "rgba(180, 180, 180, 0.2)",
      },
    },
  ],
};

const dummyOption3 = {
  yAxis: {
    type: "category",
    data: [
      "Office",
      "Transit",
      "Sport",
      "Travel",
      "Education",
      "Leisure",
      "Eat",
      "Work",
      "Shop",
    ],
  },
  xAxis: {
    type: "value",
    boundaryGap: [0, 0.01],
  },
  series: [
    {
      data: [100, 230, 300, 370, 410, 460, 500, 680, 700],
      type: "bar",
      showBackground: true,
      backgroundStyle: {
        color: "rgba(180, 180, 180, 0.2)",
      },
    },
  ],
};

const listCluster = ["Cluster 1", "Cluster 2", "Cluster 3"];
const ActivityDistribution = () => {
  const [selectedWeekly, setSelectedWeekly] = useState();
  const [cluster, setCluster] = useState("Cluster 1");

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
      <Body>
        <DistributionContent>
          <Header>
            <div className="t18-bold">People Distribution</div>
            <Image
              alt="/icons/options.svg"
              src={"/icons/options.svg"}
              width={20}
              height={20}
              style={{ cursor: "pointer" }}
            />
          </Header>
          <div className="t14-regular">Last Update 11:53 AM, 24 Apr 2023</div>
        </DistributionContent>
        <ChartsContainer>
          <CardChart
            title="Cluster Distribution"
            icon={"/icons/reportIcon.svg"}
            option={dummyOption1}
          />
          <CardChart title="Persona" option={dummyOption2} />
          <CardChart title="Trip Purpose" option={dummyOption3} />
        </ChartsContainer>
        <Divider />
        <Content>
          <div className="t14-medium">Select Persona</div>
          <div style={{width: '320px', height: '48px'}}>
            <DropDown
              name={cluster}
              items={listCluster}
              setValue={setCluster}
            />
          </div>
          <PesonaContainer>

          </PesonaContainer>
        </Content>
      </Body>
    </Container>
  );
};

export default ActivityDistribution;
