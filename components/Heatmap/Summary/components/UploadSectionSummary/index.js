import React, { useState } from "react";
import {
  ContentWrapper,
  Wrapper,
  UploadArea,
  ButtonArea,
  ContentAiAnswer,
} from "./element";
import InfoIcon from "@mui/icons-material/Info";

import {
  getAnalyzeButtonFunction,
  getTableCSVDataFunction,
  postUploadFileCSVFunction,
} from "../../../../../api/saga";

import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useSharedState } from "../../../../../context/SharedStateContext";
import { Overlay } from "../../element";
const UploadSectionSummary = () => {
  const { userID } = useSharedState();

  const [successUpload, setSuccessUpload] = useState(false);

  const [text, setText] = useState("");
  const handleClick = () => {
    setIsRotated((prev) => !prev);
  };

  const handleChange = (event) => {
    setText(event.target.value); // Update state with the new value
  };

  const [file, setFile] = useState(null);

  const uploadFile = async (fileToUpload) => {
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
    try {
      let payload = {
        query: text,
        userid: userID,
      };

      const result = await getAnalyzeButtonFunction(payload);
      console.log("MiniMenu - line 147", result);
    } catch (error) {
      console.error("Error during analysis:", error);
      // Set an error message or handle it accordingly
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      uploadFile(droppedFile);
    }
  };

  return (
    <>
      <ContentAiAnswer>
        <p>
          The early morning sky was painted in hues of pink and orange as the
          sun began its ascent, casting long shadows over the quiet streets. The
          world felt still, as if holding its breath in the moments before the
          day fully unfolded. Birds began to stir, their songs filling the air
          with a melody that seemed to speak of a new beginning, a fresh start.
          People who were already awake went about their routines, each with
          their own rhythm, unknowingly contributing to the pulse of the city.
        </p>

        <p>
          In the heart of the city, the hustle and bustle of the marketplace
          came alive. Stalls overflowed with vibrant colors—fresh fruits,
          handmade goods, and spices that filled the air with their intoxicating
          scents. Customers haggled with vendors, their voices rising and
          falling in a dance of negotiation. There was an energy here that
          couldn’t be replicated anywhere else, a sense of community in the air,
          as people came together to buy, sell, and share.
        </p>

        <p>
          Elsewhere, the serenity of nature provided a stark contrast. A gentle
          breeze rustled through the trees, their leaves whispering ancient
          secrets to anyone who would listen. The river, slow and deliberate,
          wound its way through the landscape, reflecting the sky above like a
          mirror. Time seemed to slow here, as if the rhythm of life was
          different from the hurried pace of the city. For a brief moment, the
          only sound was the soft murmur of the water, soothing and endless.
        </p>

        <p>
          As the day wore on, the world continued its dance, each moment
          slipping into the next. The sun climbed higher, casting its warmth
          over everything it touched. People went about their business, some
          rushing, others meandering, but all connected by the shared experience
          of the day. With each step forward, they unknowingly added to the
          tapestry of life, a story written one moment at a time.
        </p>
      </ContentAiAnswer>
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
