import style from "./navitem.module.css";
import Image from "next/image";
export const NavItem = ({ item, icon, active }) => {
  return (
    // <div className={`${style.box} ${active ? style.active : style.nonactive}`}>
    //   {item}
    // </div>)
    <div className={`row ${style.box}  ${active ? style.active : style.nonactive}`}>
      <div className="col-2">
        <Image
          alt={icon}
          src={icon}
          width={14}
          height={10.5}
        />
      </div>
      <div className={`py-1 col text-center font-weight-bold`}>{item}</div>
    </div>
  );
};

export default NavItem;
