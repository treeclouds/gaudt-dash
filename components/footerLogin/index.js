import Image from "next/image";
import React from "react";
import { WrapperFooter } from "./element";

const Footer = () => {
  return (
    <WrapperFooter>
      <div>
        <Image
          src="/icons/nippon-koei-logo.svg"
          alt="Nippon Logo"
          width={126}
          height={20}
        />
      </div>
      <div className="t14-regular text">
        © {new Date().getFullYear()} Nippon Koei Group. All Rights Reserved
      </div>
    </WrapperFooter>
  );
};

export default Footer;
