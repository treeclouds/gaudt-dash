import styles from "./navitem.module.css";
import Image from "next/image";
export const NavItem = ({ item, icon, active }) => {
  return (
    <div
      className={`${styles.barHeader}  ${
        active ? styles.active : styles.nonactive
      }`}
    >
      <div className={`${styles.box} `}>
        {icon ? <Image alt={icon} src={icon} width={16} height={16} /> : null}
        <div className={`${styles.label}`}>{item}</div>
      </div>
    </div>
  );
};

export default NavItem;
