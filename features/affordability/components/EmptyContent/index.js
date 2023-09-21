import Image from "next/image";
import React from "react";
import { Wrapper } from "./element";

const EmptyComponent = ({top, right}) => {
  return (
    <Wrapper top={top} right={right}>
      <div className="content-empty">
        <Image src={`/icons/click.svg`} width={24} height={24} alt="click-icon" />
        <label className="t16-medium">Click on the map to set a location or use search</label>
        <Image src={`/icons/close.svg`} width={24} height={24} alt="close-icon" />
      </div>
    </Wrapper>
  );
};

export default EmptyComponent;
