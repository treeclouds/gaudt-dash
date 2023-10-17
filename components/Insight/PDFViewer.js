import React, { useEffect, useRef } from 'react';
import * as PDFJS from "pdfjs-dist/build/pdf";


PDFJS.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS.version}/pdf.worker.min.js`;

const PDFViewer = ({ pdfUrl }) => {
  const pdfContainerRef = useRef(null);

  useEffect(() => {
    const renderPDF = async () => {
      const loadingTask = PDFJS.getDocument(pdfUrl);
      const pdf = await loadingTask?.promise;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf?.getPage(pageNumber);

        const viewport = page?.getViewport({ scale: 1 }); // Set the initial scale to 1

        const canvas = document?.createElement('canvas');
        pdfContainerRef?.current?.appendChild(canvas);

        // Calculate the scale factor to fit the page to 100vw
        const scale = window?.innerWidth / viewport?.width;

        // Update the viewport with the calculated scale
        viewport = page?.getViewport({ scale });

        // Set canvas dimensions to match the PDF page dimensions
        canvas.width = viewport?.width;
        canvas.height = viewport?.height;

        const renderContext = {
          canvasContext: canvas.getContext('2d'),
          viewport,
        };

        await page.render(renderContext).promise;
      }
    };

    renderPDF();
  }, [pdfUrl]);

  return <div ref={pdfContainerRef}></div>

};

export default PDFViewer;
