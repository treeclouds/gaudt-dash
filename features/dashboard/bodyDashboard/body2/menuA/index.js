import { Monitor } from "../../combined/Monitor"
import { MapA } from "../../map/mapA"

export const MenuA = () => {
  return (
    <div className="">
      <div className="pb-5  mt-4   ">
        <Monitor />
      </div>
      <div className="pb-5   mb-4 ms-4 me-4">
        <MapA />
      </div>
    </div>
  )
}
