import style from "./navitem.module.css";
export const NavItem = ({ item, active }) => {
  return (
    <div
      className={`${
        active
          ? style.active
          : style.box
      }`}
    >
      {item}
    </div>
  );
};

export default NavItem;
