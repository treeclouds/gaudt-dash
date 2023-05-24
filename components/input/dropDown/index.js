import Image from "next/image"
export const DropDown = ({ name }) => {
  return (
    <div className="row border border-secondary rounded-1">
      <div className="col-8 justify-content-start d-inline-flex p-2">
        {name}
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
  )
}
