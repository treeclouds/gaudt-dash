import React, { useEffect, useRef } from 'react';
import * as PDFJS from "pdfjs-dist/build/pdf";


PDFJS.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS.version}/pdf.worker.min.js`;

const PDFViewer = ({ pdfUrl }) => {
  const pdfContainerRef = useRef(null);

  useEffect(() => {
    const renderPDF = async () => {
      const loadingTask = PDFJS.getDocument(pdfUrl);
      const pdf = await loadingTask.promise;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);

        const viewport = page.getViewport({ scale: 2.15 });

        const canvas = document.createElement('canvas');
        pdfContainerRef.current.appendChild(canvas);

         // Set canvas dimensions to match the PDF page dimensions
         canvas.width = viewport.width;
         canvas.height = viewport.height;
 
        const renderContext = {
          canvasContext: canvas.getContext('2d'),
          viewport,
        };

        await page.render(renderContext).promise;
      }
    };

    renderPDF();
  }, [pdfUrl]);

  return     <div className="pdf-container">
  <style jsx>
    {`
      .pdf-container {
        width: 100%; /* Make the container full width */
        justify-content: center; /* Center the content horizontally */
        align-items: center; /* Center the content vertically */
       
      }
    `}
  </style>
  <div ref={pdfContainerRef}></div>
</div>
};

export default PDFViewer;
