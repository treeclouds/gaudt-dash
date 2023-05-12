import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";

export const Navbar = (props) => {
  const { children, page } = props;
  return (
    <nav className="navbar " style={{ backgroundColor: "#141049" }}>
      <div className="d-flex">
        <div className="navbar-brand mx-3 my-2">
          <Image
            alt="/icons/menu.svg"
            src={"/icons/menu.png"}
            width={30}
            height={30}
          />
        </div>
        <div className="navbar-brand mx-3 my-2">
          <Image
            alt="/icons/gaudt-logo.svg"
            src={"/icons/gaudt-logo.svg"}
            width={30}
            height={30}
          />
        </div>
        <div className="navbar-brand my-2 text-white fw-bold fs-4">
          GauD<span className="fs-5 fw-bolder ms-1">T</span>
        </div>
        <div className="navbar-brand fs-6 my-3 text-white">
          Traffic Congestion and Forecasting
        </div>
      </div>
    </nav>
  );
};
