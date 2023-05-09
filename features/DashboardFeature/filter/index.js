import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";

export const Filter = (props) => {
  const { children, page } = props;
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom shadow-sm ">
      <div className="container-fluid">
        <ul className="navbar-nav me-auto mb-lg-0">
          <li className="nav-item p-2 pe-0 py-1 ">
            <Image
              src="/icons/filter.svg"
              alt="settings"
              width={16}
              height={16}
            />
          </li>
          <li className="nav-item  p-2 px-2 py-2 ">Filter</li>
          <li className="nav-item  p-2 pe-0 py-1 ">
            <div className="text-white p-1 px-2 bg-dark rounded">
              Area Jakarta, Road: All Road
            </div>
          </li>
          <li className="nav-item  p-2 pe-0 py-1 ">
            <div className="text-white p-1 px-2 bg-dark rounded">+</div>
          </li>
          <li className="nav-item  p-2 pe-0 py-1 ">
            <div className="text-white p-1 px-2 bg-secondary rounded">
              Reset
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
};
