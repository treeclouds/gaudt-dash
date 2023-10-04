import React, { useEffect, useRef, useState } from "react";
import * as PDFJS from "pdfjs-dist/build/pdf";
import { LoadingScreen } from "..";
import axios from "axios";
import { DownloadWrapper } from "./element";
import Image from "next/image";

PDFJS.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS.version}/pdf.worker.min.js`;

const IndexPage = () => {
  let renderedPdf;
  const pageRenderRef = useRef(null);
  const DEFAULT_SCALE = 1;
  const [progressTxt, setprogressTxt] = useState("");
  const [loading, setLoading] = useState(true);
  const [pdfData, setPdfData] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [errorDownload, setErrorDownload] = useState(false);
  
  useEffect(() => {
    const getPDFData = async () => {
      // can be web URL
      const url = "https://api.gaudt.com/reports/getinsights?city=Jakarta";

      const response = await axios.get(url);
      if (response.status === 200) {
        setPdfData(response.data.report01);
        await downloadPDFFromURL(response.data.report01.url);
      }
    };
    getPDFData();
  }, [loading]);

  const downloadPDFFromURL = (url) => {
    const xhrObj = new XMLHttpRequest();
    xhrObj.open("GET", url, true);
    xhrObj.responseType = "blob";

    xhrObj.addEventListener("loadstart", loadStartFunction, false);
    // xhrObj.addEventListener("progress", progressFunction, false);
    xhrObj.addEventListener("error", downloadError, false);
    xhrObj.addEventListener("timeout", downloadTimeout, false);
    xhrObj.addEventListener("abort", downloadAbort, false);

    xhrObj.onreadystatechange = async (event) => {
      try {
        if (xhrObj && xhrObj.status === 400) {
          console.log("download error");
        } else {
          if (xhrObj && xhrObj.readyState === XMLHttpRequest.DONE) {
            console.log("download complete");
            const pdfData = await convertBlobToBase64(xhrObj.response);
            await loadPDFWithBlob(pdfData);
            setTimeout(() => {
              setLoading(false);
            }, 5000);
          }
        }
      } catch (error) {
        console.error("File upload exception: ", error);
      }
    };

    xhrObj.send(null);
  };

  const loadStartFunction = (event) => {
    console.log("File download started");
  };

  const downloadError = () => {
    console.log("Network Error!");
  };

  const downloadTimeout = () => {
    console.log("Network Timeout!");
  };

  const downloadAbort = () => {
    console.log("Upload Aborted!");
  };

  const loadPDFWithBlob = (pdfData) => {
    const encodedPDF = pdfData;
    const encodedData = encodedPDF.split(",");
    if (encodedData[1] !== undefined) {
      const pdfbase64 = atob(encodedData[1]);
      showPDFInCanvas(pdfbase64);
    }
  };

  const showPDFInCanvas = async (pdfData) => {
    const loadingTask = PDFJS.getDocument({ data: pdfData });
    loadingTask.promise.then(
      (pdf) => {
        renderedPdf = pdf;
        const container = pageRenderRef.current;
        const pageNo = 0;
        fetchPageNo(pageNo, renderedPdf, container);
      },
      (error) => {
        console.log("PDF error");
        setErrorDownload(true)
      }
    );
  };

  const fetchPageNo = (pageNo, pdf, container) => {
    if (pageNo < pdf._pdfInfo.numPages) {
      pageNo += 1;
      createContextForCanvas(pdf, container, pageNo).then((page) => {
        fetchPageNo(page, pdf, container);
      });
    }
  };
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
      alert("Something went wrong.. Error downloading PDF")
      setDownloading(false);
    }
  };

  const createContextForCanvas = (pdf, container, pageNo) => {
    return new Promise((resolve) => {
      pdf.getPage(pageNo).then(async (page) => {
        // Calculate scale to fit the container's width
        const containerWidth = container?.clientWidth || 1000;
        const unscaledViewport = page.getViewport({ scale: 1 });
        const scale = containerWidth / unscaledViewport.width;

        // Use the calculated scale to get the viewport
        const viewport = page.getViewport({ scale: scale });

        let canvasInHTML = {
          canvas: undefined,
          ctx: undefined,
        };

        const li = document.createElement("div");
        li.setAttribute("id", "page-" + (page._pageIndex + 1));
        li.setAttribute("style", "position: relative;");

        canvasInHTML.canvas = document.createElement("canvas");
        canvasInHTML.ctx = canvasInHTML?.canvas?.getContext("2d");
        canvasInHTML.ctx.canvas.willReadFrequently = true;
        canvasInHTML.canvas.height = viewport?.height;
        canvasInHTML.canvas.width = viewport?.width;

        li?.appendChild(canvasInHTML.canvas);
        container?.appendChild(li);

        const renderContext = {
          canvasContext: canvasInHTML.ctx,
          viewport,
        };

        let renderTask = page.render(renderContext);

        renderTask.promise.then(() => {
          if (pageNo !== null) {
            resolve(pageNo);
          }
        });

        if (pageRenderRef.current) {
          pageRenderRef.current = li;
        }
      });
    });
  };

  const convertBlobToBase64 = (data) => {
    return new Promise((resolve, reject) => {
      let fileReader = new FileReader();
      data = new Blob([data], { type: "application/pdf" });
      fileReader.onload = (evt) => {
        const result = fileReader.result;
        try {
          fileReader = null; // clear file reader
          resolve(result);
        } catch (e) {
          fileReader = null; // clear file reader
          reject(e);
        }
      };
      fileReader.readAsDataURL(data);
    });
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
              {pdfData.descriptions}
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
                {downloading ? 
                <label onClick={handleDownloadClick}>Downloading..</label>
                :
                <label onClick={handleDownloadClick}>Download PDF</label>
                }
              </div>
            </div>
          </DownloadWrapper>
        )}
        <div
          ref={pageRenderRef}
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            overflow: "auto",
          }}
        ></div>
      </div>
    );
  }
};

export default IndexPage;
