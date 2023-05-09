import React, { useState } from "react";
import { Button } from "react-bootstrap";

const Sidebar = () => {
  const [openLeft, setOpenLeft] = useState(false);
  const [openRight, setOpenRight] = useState(false);
  return (
    <div className=" d-flex justify-content-between vh-100">
      <div
        className={`bg-primary ${
          openLeft ? "w-25" : "w-5"
        }  p-5 position-relative`}
      >
        <div className="position-absolute start-100 translate-middle">
          <Button
            className=" btn-danger rounded-circle"
            onClick={() => setOpenLeft(!openLeft)}
          >
            Click
          </Button>
        </div>
      </div>
      <div
        className={`bg-primary ${
          openRight ? "w-25" : "w-5"
        }  p-5 position-relative`}
      >
        <div className="position-absolute start-0 translate-middle">
          <Button
            className=" btn-danger rounded-circle"
            onClick={() => setOpenRight(!openRight)}
          >
            Click
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
