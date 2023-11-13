import React, { useState, useEffect } from "react";
import { SearchSection, GlossaryList } from "..";
import { getGlossaryList } from "../../api/saga";
import { Wrapper, LoadingWrapper } from "./element";
import Loading from "react-loading";

const GlossaryComponent = ({ setOpen, mode = "reports", title="-" }) => {
  const dummyData = [
    {
      id: 1,
      title: "Yardang",
      description:
        "A streamlined protuberance carved from bedrock or any consolidated or semi-consolidated material by the dual action of wind abrasion and erosion, especially one found in a desert.",
    },
    {
      id: 10,
      title: "Bus and Driver",
      description: "Lorem Ipsum.",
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

  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState(dummyData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const ListLocation = async function () {
      const results = await getGlossaryList(mode);
      if (results.status === 200) {
        setData(results?.data);
        setIsLoading(false);
      }
    };
    ListLocation();
  }, [mode]);

  const filteredData = data.filter((val) =>
    val.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <Wrapper>
      <SearchSection
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setOpen={setOpen}
        list={filteredData}
        title={title}
      />
      { 
        isLoading
          ? <LoadingWrapper><Loading type={"bubbles"} color={"#625ADF"} /></LoadingWrapper>
          : <GlossaryList list={filteredData} />
      }
    </Wrapper>
  );
};

export default GlossaryComponent;
