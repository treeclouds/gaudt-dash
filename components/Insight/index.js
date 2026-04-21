import React, { useState, useEffect } from "react";
import { LoadingScreen } from "..";
import PDFViewer from "./PDFViewer";
import axios from "axios";
import { DownloadWrapper } from "./element";
import Image from "next/image";
import { useSharedState } from "../../context/SharedStateContext";
import { BASE_URL_DEV } from "../../api/saga";

const IndexPage = () => {
  let renderedPdf;
  const DEFAULT_SCALE = 1;
  const [progressTxt, setprogressTxt] = useState("");
  const [loading, setLoading] = useState(true);
  const [pdfData, setPdfData] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [errorDownload, setErrorDownload] = useState(false);
  const { sharedValue } = useSharedState();
  useEffect(() => {
    const getPDFData = async () => {
      // can be web URL
      const url = `${BASE_URL_DEV}/reports/getinsights?city=${
        sharedValue ?? "Jakarta"
      }`;

      const response = await axios.get(url);
      if (response.status === 200) {
        setPdfData(response.data.report01);

        setTimeout(() => {
          setLoading(false);
        }, 2000);
      }
    };
    getPDFData();
  }, [loading, sharedValue]);

  const handleDownloadClick = async () => {
    setDownloading(true);
    try {
      const response = await fetch(pdfData.url);
      const blob = await response.blob();

      // Create a blob URL
      const blobUrl = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `${pdfData.descriptions}.pdf`;
      a.target = "_blank";
      a.click();

      URL.revokeObjectURL(blobUrl);
      setDownloading(false);
    } catch (error) {
      alert("Something went wrong.. Error downloading PDF");
      setDownloading(false);
    }
  };

  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {loading || errorDownload ? null : (
          <DownloadWrapper>
            <div className="description">
              <Image
                alt={"/icons/text.svg"}
                src={"/icons/text.svg"}
                width={22}
                height={22}
                style={{ marginRight: "14px" }}
              />
              {pdfData?.descriptions}
            </div>
            <div className="download-wrapper">
              <div className="download-btn">
                <Image
                  alt={"/icons/download-icon.svg"}
                  src={"/icons/download-icon.svg"}
                  width={22}
                  height={22}
                  style={{ marginRight: "14px" }}
                />
                {downloading ? (
                  <label onClick={handleDownloadClick}>Downloading..</label>
                ) : (
                  <label onClick={handleDownloadClick}>Download PDF</label>
                )}
              </div>
            </div>
          </DownloadWrapper>
        )}

        {loading === false && pdfData ? (
          <PDFViewer pdfUrl={pdfData?.url} />
        ) : null}
      </div>
    );
  }
};

export default IndexPage;
