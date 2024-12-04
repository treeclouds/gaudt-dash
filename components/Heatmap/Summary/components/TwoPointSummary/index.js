import React from "react";
import {
  ColorDot,
  ContentWrapper,
  LoadingWrapper,
  Wrapper,
  WrapperTwoPointSummary,
} from "./element";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Loading from "react-loading";

const selectedAreaComponent = ({ clickedCoordinates, loadingData }) => {
  const dummyData = [
    {
      category: "bakery",
      density_score_lowest: "9,332",
      color: "#f37ac5",
      total_poi_per_category: 3,
      highest_density_poi_name_per_category: "Kallis Bakery - Senayan",
      highest_density_score_per_category: "29,770",
      lowest_density_score_per_category: "27,621",
      lowest_density_poi_name_per_category: "Sweet Roll Bakery",
    },
    {
      category: "restaurant",
      density_score_lowest: "1,200",
      color: "#52ff00",
      total_poi_per_category: 41,
      highest_density_poi_name_per_category: "RM.JOTIN",
      highest_density_score_per_category: "31,637",
      lowest_density_score_per_category: "18,664",
      lowest_density_poi_name_per_category: "The Corner Grill",
    },
    {
      category: "cafe",
      density_score_lowest: "8,700",
      color: "#ffb7a1",
      total_poi_per_category: 22,
      highest_density_poi_name_per_category: "Wardoy",
      highest_density_score_per_category: "31,845",
      lowest_density_score_per_category: "18,669",
      lowest_density_poi_name_per_category: "Morning Brew Cafe",
    },
  ];

  const dummyData2 = [
    {
      category: "bakery",
      density_score_lowest: "45,717",
      color: "#f37ac5",
      total_poi_per_category: 1,
      highest_density_poi_name_per_category: "RotiO Stasiun J",
      highest_density_score_per_category: "45,717",
      lowest_density_score_per_category: "45,717",
      lowest_density_poi_name_per_category: "Bakery Express",
    },
    {
      category: "restaurant",
      density_score_lowest: "42,980",
      color: "#52ff00",
      total_poi_per_category: 37,
      highest_density_poi_name_per_category: "Bang Dikin Wonogiri",
      highest_density_score_per_category: "70,044",
      lowest_density_score_per_category: "42,980",
      lowest_density_poi_name_per_category: "Diners Delight",
    },
    {
      category: "cafe",
      density_score_lowest: "43,961",
      color: "#ffb7a1",
      total_poi_per_category: 15,
      highest_density_poi_name_per_category: "Warkop joni",
      highest_density_score_per_category: "66,363",
      lowest_density_score_per_category: "43,961",
      lowest_density_poi_name_per_category: "Coffee Corner",
    },
  ];

  const shortenLocationName = (location) => {
    const match = location.match(/Jl\.\s[\w\s]+/);
    return match ? match[0].replace(/\sNo.*$/, "").trim() : location;
  };
  let locationName1 = "Jl. Gatot Subroto No.Kav 40";
  let locationName2 = "Jl. Tanjung Duren No.23, Kediri. Jakarta Selatan";
  return (
    <Wrapper>
      {loadingData ? (
        <LoadingWrapper>
          <Loading type={"bars"} color={"#625ADF"} />
        </LoadingWrapper>
      ) : (
        <div className="content-wrapper">
          <>
            <div className="header-content">
              <div>
                <LocationOnIcon sx={{ color: "#F04438" }} />
                <p className="t14-bold">Location 1</p>
              </div>

              <p className="t14-regular">
                {shortenLocationName(locationName1)}
              </p>
            </div>
            <div className="scroll-container">
              {dummyData.map((item, index) => (
                <ContentWrapper key={index}>
                  <div className="title">
                    <ColorDot color={item.color} />
                    <label className=" t14-regular title-category">
                      {item.category}
                    </label>
                  </div>
                  <label className="t14-regular">
                    Total POIs: <strong>{item.total_poi_per_category}</strong>
                  </label>
                  <hr />

                  <label className="t14-regular blue-title">
                    Highest Density | trips per day 400m radius
                  </label>
                  <br />
                  <label className="t14-regular">
                    {item.highest_density_poi_name_per_category} :{" "}
                    <strong>{item.highest_density_score_per_category}</strong>
                  </label>
                  <br />
                  <label className="t14-regular blue-title">
                    Lowest Density | trips per day 400m radius
                  </label>
                  <br />
                  <label className="t14-regular">
                    {item.lowest_density_poi_name_per_category} :{" "}
                    <strong>{item.lowest_density_score_per_category}</strong>
                  </label>
                </ContentWrapper>
              ))}
            </div>
          </>
          <hr className="separate-section" />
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
                  {dummyData2.map((item, index) => (
                    <ContentWrapper key={index}>
                      <div className="title">
                        <ColorDot color={item.color} />
                        <label className=" t14-regular title-category">
                          {item.category}
                        </label>
                      </div>
                      <label className="t14-regular">
                        Total POIs:{" "}
                        <strong>{item.total_poi_per_category}</strong>
                      </label>
                      <hr />

                      <label className="t14-regular blue-title">
                        Highest Density | trips per day 400m radius
                      </label>
                      <br />
                      <label className="t14-regular">
                        {item.highest_density_poi_name_per_category} :{" "}
                        <strong>
                          {item.highest_density_score_per_category}
                        </strong>
                      </label>
                      <br />
                      <label className="t14-regular blue-title">
                        Lowest Density | trips per day 400m radius
                      </label>
                      <br />
                      <label className="t14-regular">
                        {item.lowest_density_poi_name_per_category} :{" "}
                        <strong>
                          {item.lowest_density_score_per_category}
                        </strong>
                      </label>
                    </ContentWrapper>
                  ))}
                </div>
              </>
            )}
        </div>
      )}
    </Wrapper>
  );
};

export default selectedAreaComponent;
