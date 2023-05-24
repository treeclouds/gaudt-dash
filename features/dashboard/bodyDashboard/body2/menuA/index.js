import { CongesTable } from "../../../../../features/dashboard/bodyDashboard/combined/Monitor/Table/index"
import { MapA } from "../../map/mapA"
// import {CongesTable} from "../../combined/Monitor/Table/index"

export const MenuA = () => {
  return (
    <div className="">
      <div className="pb-5  mt-4   ">
        <CongesTable />
      </div>
      <div className="pb-5   mb-4 ms-4 me-4">
        <MapA />
      </div>
    </div>
  )
}
