import Image from "next/image";
export const UpIcon = () => {
  return (
    <span
      className="ms-1 border rounded "
      style={{
        fontSize: "12px",
        background: "#FEF3F2",
        fontWeight: "normal",

      }}
    >
      +40
      <Image
        className="border imageinc"
        alt={"/icons/upgreen.svg"}
        src={"/icons/upgreen.svg"}
        width={10}
        height={10}
      />
    </span>
  );
};
