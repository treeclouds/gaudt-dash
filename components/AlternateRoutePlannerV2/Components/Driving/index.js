import React from "react";
import { sanitize } from "dompurify";
import { Wrapper, ContainerDriving } from "./element";

const Index = ({ steps }) => {
  return (
    <div>
      {/* Cuma 1 heading di sini, bukan dari backend */}

      <ContainerDriving>
        <div className="sidebar" />
        <Wrapper>
          <div
            className="description"
            dangerouslySetInnerHTML={{
              __html: sanitize(steps),
            }}
          />
        </Wrapper>
      </ContainerDriving>
    </div>
  );
};

export default Index;
