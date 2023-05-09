import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";

export const Navbar = (props) => {
  const { children, page } = props;
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom">
      <div className="container-fluid">
        <ul className="navbar-nav me-auto mb-lg-0">
          <li className="nav-item p-1 ">
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "4px",
                backgroundColor: "#000000",
              }}
            ></div>
          </li>
          <li className="nav-item  p-2 ">
            <b>Traffic Congestion and Forecasting</b>
          </li>
        </ul>
        <ul className="navbar-nav mb-lg-0">
          <li className="nav-item p-1 ">
            <Image
              src="/icons/settings.svg"
              alt="settings"
              width={24}
              height={24}
            />
          </li>
          <li className="nav-item p-1 ">
            <Image
              src="/icons/choices.svg"
              alt="choices"
              width={24}
              height={24}
            />
          </li>
        </ul>
      </div>
    </nav>
  );
};
