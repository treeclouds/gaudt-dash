import Image from "next/image";
import style from "./monitor.module.css";
import TraficBox from "../../../../../../components/input/TraficBox/index";
import TraficBoxA from "../../../../../../components/input/TraficBoxA/index";

export const Congecompo = (props) => {
  var height;
  if (props.user) {
    height = "40vh";
  } else {
    height = "100%";
  }
  const congation = (con) => {
    if (con == "title") {
      const title2 = ["Median Income", "Total Congested Cost"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["256", "Rp601,487,373"];
      return numver2;
    } else {
      const descb2 = ["From Feb 20, 2022 - May 20, 2022", "Time: Day"];
      return descb2;
    }
  };
  const test = (con) => {
    if (con == "title") {
      const title2 = ["inboand"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["256"];
      return numver2;
    } else if (con == "propa") {
      const title = ["Current Average Speed ", "Free Flow Speed"];
      return title;
    } else if (con == "propab") {
      const number = ["20,6km ", "21,6km"];
      return number;
    } else {
      const descb2 = ["From Feb 20, 2022 - May 20, 2022"];
      return descb2;
    }
  };
  const testout = (con) => {
    if (con == "title") {
      const title2 = ["Outbond"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["256"];
      return numver2;
    } else if (con == "propa") {
      const title = ["Current Average Speed ", "Free Flow Speed"];
      return title;
    } else if (con == "propab") {
      const number = ["20,6km ", "21,6km"];
      return number;
    } else {
      const descb2 = ["From Feb 20, 2022 - May 20, 2022"];
      return descb2;
    }
  };
  const testvol = (con) => {
    if (con == "title") {
      const title2 = ["V/C Ratio"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["256"];
      return numver2;
    } else if (con == "propa") {
      const title = [
        "V/C Total Volume Vehicle",
        "Total Volume Inbound",
        "Total Volume Outbond",
        "Maximum Road Capacity",
      ];
      return title;
    } else if (con == "propab") {
      const number = ["0,252,0 M", "121,4 M", "130,5 M", "25,2%"];
      return number;
    } else {
      const descb2 = ["From Feb 20, 2022 - May 20, 2022"];
      return descb2;
    }
  };
  const speed = (con) => {
    if (con == "title") {
      const title2 = ["Traffic"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["25,2%"];
      return numver2;
    } else {
      const descb2 = [
        "Traffic congestion or other road obstacles causing delays.",
      ];
      return descb2;
    }
  };
  const SpeedTrafficBreakdown = (con) => {
    if (con == "title") {
      const title2 = ["Current Average Inbound Speed", "Free Flow Speed"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["20,6 KM", "25,2 KM"];
      return numver2;
    } else {
      const descb2 = ["Per Hour", "Per Hour"];
      return descb2;
    }
  };
  const Volume = (con) => {
    if (con == "title") {
      const title2 = ["V/C Ratio"];
      return title2;
    } else if (con == "number") {
      const numver2 = ["0,96"];
      return numver2;
    } else {
      const descb2 = ["V/C Ratio ideal is less than 0,85"];
      return descb2;
    }
  };
  const VCRatioBreakdown = (con) => {
    if (con == "title") {
      const title2 = [
        "V/C Total Volume Vehicle",
        "Total Volume Inbound",
        "Total Volume Outbond",
        "Maximum Road Capacity",
      ];
      return title2;
    } else if (con == "number") {
      const numver2 = ["0,252,0 M", "121,4 M", "130,5 M", "25,2%"];
      return numver2;
    } else {
    }
  };
  return (
    <div className=" container mt-1 overflow-auto " style={{ height: height }}>
      <div className={` mt-3  ${style.box}`}>
        <div className="fw-bold" style={{ fontSize: "16px" }}>
          <Image
            alt={`/icons/monitorActive.svg`}
            src={`/icons/monitorActive.svg`}
            className={`${style.blue} me-1`}
            width={16}
            height={12}
          />Congestion Now
        </div>
        <div className="mt-3 col ">
          <div class="row">
            {congation().map((item, index) => (
              <TraficBox
                Title={congation("title")[index]}
                data={congation("number")[index]}
                desc={congation()[index]}
                user={props.user}
                upicon="true"
              />
            ))}
          </div>
        </div>
      </div>

      {props.user !== "B" ? (
        <>
          <div className={` mt-3  ${style.box}`}>
            <div className="fw-bold">
              <Image
                alt={`/icons/monitorActiveblue.svg`}
                src={`/icons/monitorActiveblue.svg`}
                className={`${style.blue} me-1`}
                width={16}
                height={12}
              />Speed
            </div>
            <div className="mt-3">
              <div class="row">
                {test().map((item, index) => (
                  <TraficBoxA
                    Title={test("title")[index]}
                    data={test("number")[index]}
                    desc={test()[index]}
                    user={props.user}
                    colorte={"#3EA1FD"}
                    upicon="true"
                    avalue={test("propa")}
                    bvalue={test("propab")}
                  />
                ))}

                {testout().map((item, index) => (
                  <TraficBoxA
                    Title={testout("title")[index]}
                    data={testout("number")[index]}
                    desc={testout()[index]}
                    colorte={"#3EA1FD"}
                    user={props.user}
                    upicon="true"
                    avalue={testout("propa")}
                    bvalue={testout("propab")}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className={` mt-3  ${style.box}`}>
            <div className="fw-bold">
              <Image
                alt={`/icons/monitorActiveGreen.svg`}
                src={`/icons/monitorActiveGreen.svg`}
                className={`${style.blue} me-1`}
                width={16}
                height={12}
              />Volume
            </div>
            <div className="mt-3">
              <div class="row">
                {testvol().map((item, index) => (
                  <TraficBoxA
                    Title={testvol("title")[index]}
                    data={testvol("number")[index]}
                    desc={testvol()[index]}
                    user={props.user}
                    colorte={"#12B76A"}
                    icon="/icons/Rectangleicgreen.svg"
                    upicon="true"
                    avalue={testvol("propa")}
                    bvalue={testvol("propab")}
                  />
                ))}
              </div>
            </div>
          </div>
        </>
      ) 
      
      
      : 
      
      props.user == "B" ? (
        <>
          <div className={` mt-3  ${style.box}`}>
            <div className="fw-bold">
              <Image
                alt={`/icons/monitorActiveblue.svg`}
                src={`/icons/monitorActiveblue.svg`}
                className={`${style.blue} me-1`}
                width={16}
                height={12}
              />{" "}
              Speed
            </div>
            <div className="mt-3">
              <div class="row">
                {speed().map((item, index) => (
                  <TraficBox
                    Title={speed("title")[index]}
                    data={speed("number")[index]}
                    desc={speed()[index]}
                    user={props.user}
                    upicon="true"
                  />
                ))}
              </div>
            </div>
          </div>
          <div className={` mt-3  ${style.box}`}>
            <div className="fw-bold">Speed Trafic Breakdown</div>
            <div className="dropdown mt-2  ">
              <button
                className="d-flex justify-content-between align-items-center  border btn btn-light dropdown-toggle "
                style={{ width: "100%" }}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Average
              </button>
              <ul className="dropdown-menu" style={{ width: "100%" }}>
                <li>
                  <a className="dropdown-item" href="#">
                    Action
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Another action
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Something else here
                  </a>
                </li>
              </ul>
            </div>
            <div className="mt-3">
              <div class="row">
                {SpeedTrafficBreakdown().map((item, index) => (
                  <TraficBox
                    Title={SpeedTrafficBreakdown("title")[index]}
                    data={SpeedTrafficBreakdown("number")[index]}
                    desc={SpeedTrafficBreakdown()[index]}
                    user={props.user}
                    colorte="#3EA1FD"
                  />
                ))}
              </div>
            </div>
          </div>
          <div className={` mt-3  ${style.box}`}>
            <div className="fw-bold">
            <Image
                alt={`/icons/monitorActiveGreen.svg`}
                src={`/icons/monitorActiveGreen.svg`}
                className={`${style.blue} me-1`}
                width={16}
                height={12}
              />{" "}Volume</div>
            <div className="mt-3">
              <div class="row">
                {Volume().map((item, index) => (
                  <TraficBox
                    Title={Volume("title")[index]}
                    data={Volume("number")[index]}
                    desc={Volume()[index]}
                    user={props.user}
                    colorte="#12B76A"
                    icon="/icons/monitorActiveGreen.svg"
                    upicon="true"
                  />
                ))}
              </div>
            </div>
          </div>
          <div className={` mt-3  ${style.box}`}>
            <div className="fw-bold">
            <Image
                alt={`/icons/monitorActiveGreen.svg`}
                src={`/icons/monitorActiveGreen.svg`}
                className={`${style.blue} me-1`}
                width={16}
                height={12}
              />{" "}VCRatioBreakdown</div>
            <div className="mt-3">
              <div class="row">
                {VCRatioBreakdown("title").map((item, index) => (
                  <TraficBox
                    Title={VCRatioBreakdown("title")[index]}
                    data={VCRatioBreakdown("number")[index]}
                    user={props.user}
                    colorte="#12B76A"
                    icon="/icons/monitorActiveGreen.svg"
                  />
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        ""
      )}
    </div>
  );
};
