import React from "react";
import {
  ColorDot,
  ContentWrapper,
  Wrapper,
  WrapperTwoPointSummary,
} from "./element";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const selectedAreaComponent = ({ clickedCoordinates }) => {
  const dummyData = [
    {
      category: "bakery",
      numberpoi: 99,
      density_score_highest: 33999,
      name_density_higest: "Moo Bakery Cilandak",
      name_density_lowest: "Coco Chips",
      density_score_lowest: 9332,
      color: "#f37ac5", // Pink color for bakery
    },
    {
      category: "restaurant",
      numberpoi: 45,
      density_score_highest: 28999,
      name_density_higest: "Steak House Central",
      name_density_lowest: "Burger Shack",
      density_score_lowest: 1200,
      color: "#52ff00", // Green color for restaurant
    },
    {
      category: "cafe",
      numberpoi: 78,
      density_score_highest: 22000,
      name_density_higest: "Cafe Latte Heaven",
      name_density_lowest: "Mocha Bar",
      density_score_lowest: 8700,
      color: "#ffb7a1", // Light orange color for cafe
    },
    {
      category: "unknown",
      numberpoi: 10,
      density_score_highest: 15000,
      name_density_higest: "Mystery Spot",
      name_density_lowest: "Hidden Gem",
      density_score_lowest: 3000,
      color: "#0000FF", // Default blue color for unknown
    },
  ];
  const shortenLocationName = (location) => {
    const match = location.match(/Jl\.\s[\w\s]+/);
    return match ? match[0].replace(/\sNo.*$/, "").trim() : location;
  };
  let locationName1 = "Jl. Gatot Subroto No.Kav 40";
  let locationName2 = "Jl. Tanjung Duren No.23, Kediri. Jakarta Selatan";
  console.log("clickedCoordinates", clickedCoordinates); //later di hapus
  return (
    <Wrapper>
      <div className="content-wrapper">
        <>
          <div className="header-content">
            <div>
              <LocationOnIcon sx={{ color: "#F04438" }} />
              <p className="t14-bold">Location 1</p>
            </div>

            <p className="t14-regular">{shortenLocationName(locationName1)}</p>
          </div>
          <div className="scroll-container">
            {dummyData.map((item, index) => (
              <ContentWrapper key={index}>
                <div className="title">
                  <ColorDot color={item.color} />
                  <p className=" t14-regular title-category">{item.category}</p>
                </div>
                <p className="t14-regular">
                  Number of POIs: <strong>{item.numberpoi}</strong>
                </p>
                <hr />

                <p className="t14-regular blue-title">Highest Density Score</p>
                <p className="t14-regular ">
                  {item.name_density_higest} :{" "}
                  <strong>{item.density_score_highest}</strong>
                </p>

                <p className="t14-regular blue-title">Lowest Density Score</p>
                <p className="t14-regular ">
                  {item.name_density_lowest} :{" "}
                  <strong>{item.density_score_lowest}</strong>
                </p>
              </ContentWrapper>
            ))}
          </div>
        </>
        {/* this code temporary only */}
        {clickedCoordinates.length > 0 &&
          clickedCoordinates?.length % 2 === 0 && (
            <>
              <div className="header-content">
                <div>
                  <LocationOnIcon sx={{ color: "#F04438" }} />
                  <p className="t14-bold">Location 2</p>
                </div>

                <p className="t14-regular">
                  {shortenLocationName(locationName2)}
                </p>
              </div>
              <div className="scroll-container">
                {dummyData.map((item, index) => (
                  <ContentWrapper key={index}>
                    <div className="title">
                      <ColorDot color={item.color} />
                      <p className=" t14-regular title-category">
                        {item.category}
                      </p>
                    </div>
                    <p className="t14-regular">
                      Number of POIs: <strong>{item.numberpoi}</strong>
                    </p>
                    <hr />

                    <p className="t14-regular blue-title">
                      Highest Density Score
                    </p>
                    <p className="t14-regular ">
                      {item.name_density_higest} :{" "}
                      <strong>{item.density_score_highest}</strong>
                    </p>

                    <p className="t14-regular blue-title">
                      Lowest Density Score
                    </p>
                    <p className="t14-regular ">
                      {item.name_density_lowest} :{" "}
                      <strong>{item.density_score_lowest}</strong>
                    </p>
                  </ContentWrapper>
                ))}
              </div>
            </>
          )}
      </div>
    </Wrapper>
  );
};

export default selectedAreaComponent;
