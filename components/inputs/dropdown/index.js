import Image from "next/image";
import styles from "./dropdown.module.css";
export const DropDown = ({ name, items, setValue }) => {
  return (
    <div className={`dropdown ${styles.container}`}>
      <div
        className={`${styles.btn}`}
        id="dropdownMenuButton1"
        data-bs-toggle="dropdown"
      >
        <div className={`${styles.label}`}>{name}</div>
        <div className={`${styles.icon}`}>
          <Image
            alt="/icons/drop.svg"
            src={"/icons/drop.svg"}
            width={10}
            height={10}
          />
        </div>
      </div>

      <ul
        className="dropdown-menu"
        style={{ width: "100%" }}
        aria-labelledby="dropdownMenuButton1"
      >
        {items.map((data, index) => (
          <li key={index}>
            <a className="dropdown-item"  onClick={() => setValue(data)}>
                {data}
            </a>
          </li>
        ))}
        {/* <li>
          <a className="dropdown-item">
            Action
          </a>
        </li>
        <li>
          <a className="dropdown-item">
            Another action
          </a>
        </li>
        <li>
          <a className="dropdown-item">
            Something else here
          </a>
        </li> */}
      </ul>
    </div>
  );
};
