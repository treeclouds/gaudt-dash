import React, { useEffect, useRef, useState } from "react";
import * as PDFJS from "pdfjs-dist/build/pdf";

PDFJS.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS.version}/pdf.worker.min.js`;

const PDFViewer = ({ pdfUrl }) => {
  const pdfContainerRef = useRef(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    // guard: jangan render kalau pdfUrl belum ada/invalid
    if (!pdfUrl) {
      setError(true);
      return;
    }

    let isCancelled = false; // cegah setState setelah unmount

    const renderPDF = async () => {
      try {
        setError(false);
        const loadingTask = PDFJS.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;

        // bersihkan canvas lama sebelum render ulang (kalau pdfUrl berubah)
        if (pdfContainerRef.current) {
          pdfContainerRef.current.innerHTML = "";
        }

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
          if (isCancelled) return;

          const page = await pdf.getPage(pageNumber);
          let viewport = page.getViewport({ scale: 1 });

          const canvas = document.createElement("canvas");
          pdfContainerRef?.current?.appendChild(canvas);

          const scale = window.innerWidth / viewport.width;
          viewport = page.getViewport({ scale });

          canvas.width = viewport.width;
          canvas.height = viewport.height;

          const renderContext = {
            canvasContext: canvas.getContext("2d"),
            viewport,
          };

          await page.render(renderContext).promise;
        }
      } catch (err) {
        console.error("Failed to render PDF:", err);
        if (!isCancelled) setError(true);
      }
    };

    renderPDF();

    return () => {
      isCancelled = true;
    };
  }, [pdfUrl]);

  if (error) {
    return (
      <div className="t20-semibold">
        PDF Failed to load. Check Internet connection or contact administrator.
      </div>
    );
  }

  return <div ref={pdfContainerRef}></div>;
};

export default PDFViewer;
