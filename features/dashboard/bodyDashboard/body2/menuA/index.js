import { CongesTable } from "../../../../../features/dashboard/bodyDashboard/combined/Monitor/Table/index";
import { MapA } from "../../map/mapA";
// import {CongesTable} from "../../combined/Monitor/Table/index"

export const MenuA = () => {
  return (
    <div className="container d-flex">
      <div className="row">
        <div className="col pb-1  mt-4   ">
          <CongesTable />
        </div>
        <div className="pb-1  col  ms-4 me-4">
          <MapA />
        </div>
      </div>
    </div>
  );
};
