import React from "react";
import { sanitize } from "dompurify";
import { Wrapper, ContainerDriving, Bullet } from "./element";

const index = ({ steps, isFirst, isLast }) => {
  return (
    <ContainerDriving isFirst={isFirst} isLast={isLast}>
      <div className="sidebar" />
      <Wrapper>
        <Bullet />
        <div
          className="t14-regular description"
          dangerouslySetInnerHTML={{
            __html: sanitize(steps?.instructions || steps),
          }}
        />
        <div className="t12-medium description">{steps?.distance?.text}</div>
      </Wrapper>
    </ContainerDriving>
  );
};

export default index;
