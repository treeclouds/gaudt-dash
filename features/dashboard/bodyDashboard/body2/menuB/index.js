import Image from "next/image";
import { CombinedMenu } from "../../combined";

export const MenuB = () => {
  return (
    <div>
      <div className="d-flex justify-content-between px-4 mb-1 pt-3 fw-bolder">
        <div>Summary</div>
        <div>
          <Image
            alt="/icons/options.svg"
            src={"/icons/options.svg"}
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="px-4 mb-4 ">
        <span style={{ color: "#475467" }}>
          Last Update 11:53 AM, 24 Apr 2023
        </span>
      </div>
      <CombinedMenu />;
    </div>
  );
};
