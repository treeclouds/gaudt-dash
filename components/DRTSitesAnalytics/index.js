import React, { useState } from "react";
import { SearchWrapper, WrapperIframe } from "./element";
import DropDownSearch from "./dropDownSearch";
import { LoadingScreen } from "..";

const ProptechAnalytic = () => {
  const [zoomData, setZoomData] = useState(
    "https://lookerstudio.google.com/embed/reporting/376e7ce5-30cf-49f7-b736-7da0a31fdc7f/page/GdvnD"
  );

  return (
    <>
      <SearchWrapper>
        <div>Search</div>
        <DropDownSearch setZoomData={setZoomData} />
      </SearchWrapper>

      <WrapperIframe>
        <iframe
          src={zoomData}
          allowFullScreen
          sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        ></iframe>
      </WrapperIframe>
    </>
  );
};

export default ProptechAnalytic;
