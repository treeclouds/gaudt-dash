import React, { useState } from "react";
import {
  ContentWrapper,
  RotatingIcon,
  Wrapper,
  UploadArea,
  ButtonArea,
} from "./element";
import InfoIcon from "@mui/icons-material/Info";
import { useSharedState } from "../../../context/SharedStateContext";
import {
  getAnalyzeButtonFunction,
  getTableCSVDataFunction,
  postUploadFileCSVFunction,
} from "../../../api/saga";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
const MiniMenu = ({ setDisplaySummary }) => {
  const { userID } = useSharedState();
  const [open, setOpen] = useState(false);
  const [loadingTable, setLoadingTable] = useState(true);
  const [successUpload, setSuccessUpload] = useState(false);

  const [dataTable, setDataTable] = useState([]);
  const DataModal = ({ open, onClose, data }) => {
    if (!data || data.length === 0) {
      return;
    }
    const columns = Object?.keys(data[0]);
    return (
      <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
        <DialogTitle>Property Details</DialogTitle>
        <DialogContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map((col) => (
                    <TableCell key={col}>{col}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {loadingTable ? (
                  <>...</>
                ) : (
                  data.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                      {columns.map((col) => (
                        <TableCell key={col}>{row[col]}</TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
      </Dialog>
    );
  };

  const [isRotated, setIsRotated] = useState(false);
  const [text, setText] = useState("");
  const handleClick = () => {
    setIsRotated((prev) => !prev);
  };

  const handleChange = (event) => {
    setText(event.target.value); // Update state with the new value
  };

  const [file, setFile] = useState(null);

  const uploadFile = async (fileToUpload) => {
    setSuccessUpload(false);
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

  const generateTable = async () => {
    setOpen(true);
    setLoadingTable(true);
    try {
      let payload = { userid: userID };
      const result = await getTableCSVDataFunction(payload);

      if (result.status === 200) {
        setDataTable(result.data); // Update table data
      }
    } catch (error) {
      console.error("Error fetching table data", error);
    } finally {
      setLoadingTable(false); // End loading
    }
  };

  const handleAnalyze = async () => {
    try {
      setDisplaySummary(true); // Show summary or loading state while waiting for the response
      let payload = {
        query: text,
        userid: userID,
      };

      const result = await getAnalyzeButtonFunction(payload);
      console.log("MiniMenu - line 147", result);
    } catch (error) {
      console.error("Error during analysis:", error);
      // Set an error message or handle it accordingly
      setErrorMessage("An unexpected error occurred.");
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
      <Wrapper onClick={handleClick}>
        <RotatingIcon fontSize="small" isRotated={isRotated} />
      </Wrapper>
      <ContentWrapper isRotated={isRotated}>
        <h4 className="t16-semibold">Analyze Dataset</h4>
        <div className="warning-sign">
          {successUpload ? (
            <CheckCircleOutlineIcon fontSize="small" />
          ) : (
            <InfoIcon fontSize="small" />
          )}
          <label className="t12-regular ">
            {successUpload
              ? "Success Upload File"
              : "You need to upload the Dataset for analysis"}
          </label>
        </div>

        <UploadArea
          isEmpty={!file}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => document.getElementById("fileInput").click()}
        >
          {file ? (
            <p className="t12-regular">{file.name}</p>
          ) : (
            <p className="t12-regular">Upload here</p>
          )}
          <input
            id="fileInput"
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </UploadArea>

        <textarea
          value={text}
          onChange={handleChange}
          class="custom-textarea"
          placeholder="Enter your text here..."
        ></textarea>

        <ButtonArea>
          <div
            className={successUpload ? `btn-outline` : `btn-outline-disabled`}
            onClick={successUpload ? generateTable : null}
          >
            Show Table
          </div>
          <div
            className={successUpload ? `btn` : `btn-disabled `}
            onClick={successUpload ? handleAnalyze : null}
          >
            Analyze
          </div>
        </ButtonArea>

        <DataModal
          open={open}
          onClose={() => setOpen(false)}
          data={dataTable}
        />
      </ContentWrapper>
    </>
  );
};

export default MiniMenu;
