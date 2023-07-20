import React, { useState } from "react";
import { GlossaryList } from "../../components";
import Layout from "../../components/layout";

const Calender = () => {
  const dummyData = [
    {
      id: 1,
      title: "Yardang",
      description:
        "A streamlined protuberance carved from bedrock or any consolidated or semi-consolidated material by the dual action of wind abrasion and erosion, especially one found in a desert.",
    },
    {
      id: 5,
      title: "Water Mapping",
      description:
        "The collection and presentation of point data related to the distribution, status, and sustainability of water supplies, generally by overlaying these data on a map showing administrative boundaries and population data, which can help to visualize and predict coverage issues and inform water management practices.",
    },
    {
      id: 2,
      title: "Zonation",
      description:
        "In biogeography and ecology, the separation of the Earth's flora and fauna into distinct groups occupying characteristic habitats, biomes, ecozones, or other idealized geographic divisions, primarily defined by climate, for the purpose of identifying and categorizing patterns in biodiversity.",
    },
    {
      id: 3,
      title: "Zoning",
      description:
        "The public regulation of land and building use to control the character of a place.",
    },
    {
      id: 4,
      title: "Accessibility",
      description:
        "A measure of the quality and connectivity of the transportation network in the service area, including the availability of public transportation, bike lanes, and pedestrian infrastructure.",
    },
  ];

  const searchTerm = ''

  const filteredData = dummyData.filter((val) => val.title.toLowerCase().includes(searchTerm.toLowerCase()));

  console.log(filteredData)
  return <Layout>
    <div className="row">
      <div className="col-4">INI MAP</div>
      <div className="col-8">
        <GlossaryList list={dummyData} />
      </div>
    </div>


  </Layout>;
};

export default Calender;
