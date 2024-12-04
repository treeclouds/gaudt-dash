import React, { useState } from "react";
import {
  ContentWrapper,
  ContentPlaceWrapper,
  Wrapper,
  UploadArea,
  ButtonArea,
  ContentAiAnswer,
  EmptyWrapper,
} from "./element";
import {
  Wrapper as TwoPointWrapper,
  ColorDot,
  ContentWrapper as TwoPointContentWrapper,
} from "../TwoPointSummary/element";
import InfoIcon from "@mui/icons-material/Info";

import {
  getAnalyzeButtonFunction,
  getTableCSVDataFunction,
  postUploadFileCSVFunction,
} from "../../../../../api/saga";

import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useSharedState } from "../../../../../context/SharedStateContext";

const UploadSectionSummary = ({
  insightState,
  updateMarkerAndCircle,
  removeAll,
  locationCountRef,
}) => {
  const { generateInsight, setGenerateInsight } = insightState;
  const { userID } = useSharedState();

  const [successUpload, setSuccessUpload] = useState(false);
  const [generateData, setGenerateData] = useState("");

  const [text, setText] = useState("");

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

  const handleClick = () => {
    setIsRotated((prev) => !prev);
  };

  const handleChange = (event) => {
    setText(event.target.value); // Update state with the new value
  };

  const [file, setFile] = useState(null);

  const uploadFile = async (fileToUpload) => {
    setSuccessUpload(true);

    if (!fileToUpload) {
      alert("Please select a file before uploading.");
      return;
    }

    const formData = new FormData();
    formData.append("file", fileToUpload);
    formData.append("userid", userID);

    try {
      await postUploadFileCSVFunction(formData);
      setSuccessUpload(true);
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Failed to upload file. Please try again.");
    }
  };
  let locationName1 = "Jl. Gatot Subroto No.Kav 40";
  let locationName2 = "Jl. Tanjung Duren No.23, Kediri. Jakarta Selatan";
  const shortenLocationName = (location) => {
    const match = location.match(/Jl\.\s[\w\s]+/);
    return match ? match[0].replace(/\sNo.*$/, "").trim() : location;
  };
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    // Check if the selected file is a CSV
    if (selectedFile && selectedFile.type === "text/csv") {
      setFile(selectedFile); // Update state for later use
      uploadFile(selectedFile); // Pass the file directly to uploadFile
    } else {
      alert("Please select a valid CSV file.");
    }
  };
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleAnalyze = async () => {
    if (text.includes("price")) {
      removeAll();
      setGenerateData("price");
      setGenerateInsight(false);
    } else if (text.includes("place")) {
      removeAll();
      setGenerateData("place");
      setGenerateInsight(true);
      // Coordinates for Pasar Baru
      const lat1 = -6.1645; // Pasar Baru Latitude
      const lng1 = 106.83; // Pasar Baru Longitude

      // Coordinates for Kemayoran (nearby)
      const lat2 = -6.146; // Kemayoran Latitude
      const lng2 = 106.835; // Kemayoran Longitude
      updateMarkerAndCircle(lng1, lat1, "upload_summary");
      setTimeout(() => {
        locationCountRef.current += 1;
        updateMarkerAndCircle(lng2, lat2, "upload_summary");
      }, 500);
    } else {
      setGenerateData("");
      setGenerateInsight(false);
    }

    // try {
    //   let payload = {
    //     query: text,
    //     userid: userID,
    //   };

    //   const result = await getAnalyzeButtonFunction(payload);
    //   console.log("MiniMenu - line 147", result);
    // } catch (error) {
    //   console.error("Error during analysis:", error);
    //   // Set an error message or handle it accordingly
    // }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      uploadFile(droppedFile);
    }
  };
  const renderContent = (condition) => {
    switch (condition) {
      case "price":
        return (
          <ContentAiAnswer>
            <label className="t14-semibold">Explanation</label>
            <p className="t14-regular">
              The result indicates the two most affordable based on price. In
              maecenas consectetur turpis risus consequat mauris lorem tellus
              purus. Leo at lacus facilisis tristique dignissim sed ipsum.
            </p>

            <label className="t14-semibold">Insight-Benefit from Query</label>
            <p className="t14-regular">
              By identifying affordable locations, property developers can
              tailor their marketing strategies to hightlight the value
              propositions. Leo at lacus facilisis tristique dignissim sed
              ipsum.
            </p>

            <label className="t14-semibold">
              Insight-Location Preferences-Negative
            </label>
            <p className="t14-regular">
              Utan Panjang, while more expensive may offer better amenities or
              infrastructure which could justify the higher price for certain
              buyers.
            </p>

            <label className="t14-semibold">
              Insight-Location Preferences-Positive
            </label>
            <p className="t14-regular">
              Apron Kemayoran’s affordability could appeal to first-time
              homebuyers or investors looking or rentall properties.
            </p>

            <label className="t14-semibold">Reasoning</label>
            <p className="t14-regular">
              The code uses the Panda Library to find the two entities with the
              smallest price in the dataset. the smallest function is speciality
              design to retrive the smallest volume in the specific column. By
              focusing on geometry, price and location, we can focus on relevant
              columns on the query
            </p>

            <label className="t14-semibold">Result 0 Location</label>
            <p className="t14-regular">Apron Kemayoran’s</p>

            <label className="t14-semibold">Result 0 Price</label>
            <p className="t14-regular">185,000,000</p>

            <label className="t14-semibold">Result 0 geometry</label>
            <p className="t14-regular">
              POINT(106.85358621609862,-6.156815215667251)
            </p>

            <label className="t14-semibold">Result 1 Location</label>
            <p className="t14-regular">Utang Panjang</p>

            <label className="t14-semibold">Result 1 Price</label>
            <p className="t14-regular">200,000,000</p>

            <label className="t14-semibold">Result 1 geometry</label>
            <p className="t14-regular">
              POINT(106.85345739748567,-6.165099432617525)
            </p>
          </ContentAiAnswer>
        );

      case "place":
        return (
          <TwoPointWrapper>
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

                <div className="scroll-container-uploadsection">
                  {dummyData.map((item, index) => (
                    <TwoPointContentWrapper key={index}>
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
                    </TwoPointContentWrapper>
                  ))}
                </div>
              </>
              <hr className="separate-section" />
              {/* this code temporary only */}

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
                <div className="scroll-container-uploadsection">
                  {dummyData2.map((item, index) => (
                    <TwoPointContentWrapper key={index}>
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
                    </TwoPointContentWrapper>
                  ))}
                </div>
              </>
            </div>
          </TwoPointWrapper>
        );

      default:
        return (
          <EmptyWrapper>
            <div className="t14-regular empty-word ">
              The insight results will appear here after you input a command.
            </div>
          </EmptyWrapper>
        );
    }
  };

  return (
    <>
      {successUpload && renderContent(generateData)}

      <Wrapper successUpload={successUpload}>
        <ContentWrapper successUpload={successUpload}>
          {!successUpload && (
            <div className="warning-sign">
              <InfoIcon fontSize="small" />
              <label className="t12-regular ">
                Upload your dataset to get AI insights.
              </label>
            </div>
          )}

          <UploadArea
            isEmpty={!file}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => document.getElementById("fileInput").click()}
          >
            {file ? (
              <p className="t12-regular">
                <span>
                  <CheckCircleIcon
                    fontSize="small"
                    style={{ color: "#12B76A" }}
                  />
                </span>{" "}
                {file.name} | <span>Update</span>
              </p>
            ) : (
              <p className="t12-regular">
                Drop or <span>upload</span> file to attach
              </p>
            )}
            <input
              id="fileInput"
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </UploadArea>

          {successUpload && (
            <>
              <label className="t14-semibold" style={{ marginTop: "2rem" }}>
                Hi, I&#39;m GauDT AI, what can I help you?
              </label>
              <textarea
                value={text}
                onChange={handleChange}
                class="custom-textarea"
                placeholder="Enter your text here..."
              ></textarea>
            </>
          )}

          <ButtonArea>
            <div></div>
            <div
              className={successUpload ? `btn` : `btn-disabled `}
              onClick={successUpload ? handleAnalyze : null}
            >
              Generate Insight
              <span>
                <ArrowCircleUpIcon
                  fontSize="small"
                  style={{ color: "white", marginLeft: "1%" }}
                />
              </span>
            </div>
          </ButtonArea>
        </ContentWrapper>
      </Wrapper>
    </>
  );
};

export default UploadSectionSummary;
