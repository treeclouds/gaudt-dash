import Image from "next/image";
export const DropDown = () => {
  return (
    // <div className="dropdown">
    //   <button
    //     className="btn btn-secondary dropdown-toggle"
    //     type="button"
    //     id="dropdownMenuButton"
    //     data-toggle="dropdown"
    //     aria-haspopup="true"
    //     aria-expanded="false"
    //   >
    //     Dropdown button
    //   </button>
    //   <div className="dropdown-menu" aria-labelledby="dropdownMenuButton">
    //     <a className="dropdown-item" href="#">
    //       Action
    //     </a>
    //     <a className="dropdown-item" href="#">
    //       Another action
    //     </a>
    //     <a className="dropdown-item" href="#">
    //       Something else here
    //     </a>
    //   </div>
    // </div>
    <div className="row border border-secondary">
      <div className="col-8 justify-content-start d-inline-flex p-2">
        Average
      </div>
      <div className="col-4 justify-content-end pt-2">
        <Image
          alt="/icons/drop.svg"
          src={"/icons/drop.svg"}
          width={15}
          height={15}
        />
      </div>
    </div>
  );
};
