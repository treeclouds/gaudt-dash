import Image from "next/image";

export const MyIcon = () => {
    return (
      <Image
        alt="/icons/calendar.svg"
        src={"/icons/calendar.svg"}
        width={15}
        height={15}
        style={{marginRight: '15px'}}
      />
    );
  };