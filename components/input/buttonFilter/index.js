import style from "./buttonfilter.module.css";

export const ButtonFilter = ({ name, active }) => {
  return (
    <div
      className={`py-2 ${style.box} ${
        active
          ? style.active
          : null
      }`}
    >
      {name}
    </div>
  );
};

export default ButtonFilter;
