import Image from "next/image"
import styles from "./dropdown.module.css"
import { formatSubstring } from "../../../utils/formatter"
export const DropDown = ({
  name,
  items,
  setValue,
  placeholder,
  falseTrue,
  setFalseTrue,
  menu,
  handleApply,
  OriginDestination,
}) => {
  if (items) {
    if (!OriginDestination) {
      if (items.filter((a) => a === name).length < 1) {
        setValue(items[0])
      }
      if (!name && !placeholder) {
        setValue(items[0])
      }
    } else {
      
    }
  }
  return (
    <div className={`dropdown ${styles.container}`}>
      <style jsx>{`
        .dropdown {
          height: 105%;
        }
        #dropdownMenuButton1 {
          height: 100%;
        }
        #dropdownMenuButton1.show {
          border-radius: 8px;
          border: 1px solid var(--primary-300, #625adf);
          background: var(--base-white, #fff);
          box-shadow: 0px 0px 0px 4px #f4ebff,
            0px 1px 2px 0px rgba(16, 24, 40, 0.05);
        }
      `}</style>
      <div
        className={`${styles.btn}`}
        id="dropdownMenuButton1"
        data-bs-toggle="dropdown"
      >
        {name === "" || !name ? (
          <div className={styles.placeholder}>{placeholder}</div>
        ) : (
          <div className={`${styles.label} t14-medium`}>
            {menu === "CP" ? name.slice(0, 19) + "..." : name}
          </div>
        )}

        <div className={`${styles.icon}`}>
          <Image
            alt="/icons/drop.svg"
            src={"/icons/drop.svg"}
            width={13}
            height={13}
          />
        </div>
      </div>

      <div
        className={`dropdown-menu ${styles.dropDownContainer}`}
        aria-labelledby="dropdownMenuButton1"
      >
        {items ? (
          items.map((data, index) => (
            <li key={index}>
              {data === name ? (
                <a
                  className={`dropdown-item ${styles.dropDownContentActive}`}
                  onClick={() => {
                    setValue(data)
                    if (typeof falseTrue === "boolean") {
                      setFalseTrue(!falseTrue)
                    }
                  }}
                >
                  <div>
                    {menu !== "CP"
                      ? formatSubstring(data, 16)
                      : data.slice(0, 100)}
                  </div>
                  <div className={`${styles.imageCheck}`}>
                    <Image
                      alt="/icons/affordability/check.svg"
                      src={"/icons/affordability/check.svg"}
                      width={14}
                      height={14}
                    />
                  </div>
                </a>
              ) : (
                <a
                  className={`dropdown-item ${styles.dropDownContent}`}
                  onClick={() => {
                    setValue(data)
                    if (handleApply) {
                      handleApply()
                    }
                    if (typeof falseTrue === "boolean") {
                      setFalseTrue(!falseTrue)
                    }
                  }}
                >
                  {menu !== "CP"
                    ? formatSubstring(data, 16)
                    : data.slice(0, 100)}
                </a>
              )}
            </li>
          ))
        ) : (
          <></>
        )}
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
      </div>
    </div>
  )
}
