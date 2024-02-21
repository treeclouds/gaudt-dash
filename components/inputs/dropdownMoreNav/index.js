import Image from "next/image"
import styles from "./dropdownMoreNav.module.css"
import { formatSubstring } from "../../../utils/formatter"
export const DropdownMoreNav = ({
  name,
  items,
  setValue,
  placeholder,
  falseTrue,
  setFalseTrue,
  menu,
  handleApply,
  OriginDestination,
  setIndex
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
                    {data}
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
                    if(data == "Intervention Opportunity") setIndex(3)
                    else if (data == "Intervention Opportunity2")setIndex(4)
                    else if (data == "Intervention Opportunity3")setIndex(5)

                    if (handleApply) {
                      handleApply()
                    }
                    if (typeof falseTrue === "boolean") {
                      setFalseTrue(!falseTrue)
                    }
                  }}
                >
                  {data}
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
