import React, { useState, useEffect } from "react";
import { LoadingScreen } from "..";
import PDFViewer from "./PDFViewer";
import axios from "axios";
import { DownloadWrapper } from "./element";
import Image from "next/image";
import { useSharedState } from "../../context/SharedStateContext";
import { BASE_URL_DEV } from "../../api/saga";

const IndexPage = () => {
  const [loading, setLoading] = useState(true);
  const [pdfData, setPdfData] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [errorFetch, setErrorFetch] = useState(false);
  const { sharedValue } = useSharedState();

  useEffect(() => {
    let isCancelled = false;

    const getPDFData = async () => {
      setLoading(true);
      setErrorFetch(false);

      try {
        const url = `${BASE_URL_DEV}/reports/getinsights?city=${
          sharedValue ?? "Jakarta"
        }`;
        const response = await axios.get(url);

        if (isCancelled) return;

        if (response.status === 200 && response.data?.report01?.url) {
          setPdfData(response.data.report01);
        } else {
          // response sukses tapi data gak lengkap (misal url kosong)
          setErrorFetch(true);
        }
      } catch (error) {
        console.error("Failed to fetch PDF data:", error);
        if (!isCancelled) setErrorFetch(true);
      } finally {
        if (!isCancelled) {
          setTimeout(() => {
            setLoading(false);
          }, 2000);
        }
      }
    };

    getPDFData();

    return () => {
      isCancelled = true;
    };
  }, [sharedValue]);

  const handleDownloadClick = async () => {
    if (!pdfData?.url) return;

    setDownloading(true);
    try {
      const response = await fetch(pdfData.url);
      if (!response.ok) throw new Error("Failed to fetch PDF file");

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `${pdfData.descriptions ?? "report"}.pdf`;
      a.click();

      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Failed to download PDF:", error);
      alert("Something went wrong.. Error downloading PDF");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return <LoadingScreen />;
  }

  if (errorFetch) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "50vh",
        }}
      >
        <p>Gagal memuat data laporan. Silakan coba lagi nanti.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      {pdfData && (
        <DownloadWrapper>
          <div className="description">
            <Image
              alt="text icon"
              src="/icons/text.svg"
              width={22}
              height={22}
              style={{ marginRight: "14px" }}
            />
            {pdfData?.descriptions}
          </div>
          <div className="download-wrapper">
            <div className="download-btn">
              <Image
                alt="download icon"
                src="/icons/download-icon.svg"
                width={22}
                height={22}
                style={{ marginRight: "14px" }}
              />
              <label
                onClick={downloading ? undefined : handleDownloadClick}
                style={{
                  opacity: downloading ? 0.5 : 1,
                  cursor: downloading ? "not-allowed" : "pointer",
                }}
              >
                {downloading ? "Downloading.." : "Download PDF"}
              </label>
            </div>
          </div>
        </DownloadWrapper>
      )}

      {pdfData?.url && <PDFViewer pdfUrl={pdfData.url} />}
    </div>
  );
};

export default IndexPage;
