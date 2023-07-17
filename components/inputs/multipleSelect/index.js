import { useState } from "react"
import { MultiSelect } from "react-multi-select-component"
import styles from "./multipleSelect.module.css"
import Image from "next/image"
import { CheckBoxItem } from "../checkBoxItem"

export const MultipleSelect = ({ options, filter, setFilter }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [optionFilter, setOptionFilter] = useState(options)

  const updateFieldChanged = (index) => (e) => {
    let newArr = [...optionFilter] // copying the old datas array
    // a deep copy is not needed as we are overriding the whole object below, and not setting a property of it. this does not mutate the state.
    newArr[index].active = !newArr[index].active // replace e.target.value with whatever you want to change it to
    if (newArr[index].active) {
      setFilter([...filter, newArr[index].label])
    } else {
    }
    // console.log("NEW ARRAY", newArr)
    setOptionFilter(newArr)
  }

  function handleMultipleSelect() {}

  function selectedFormat() {
    if (filter.length === options.length) {
      return "Selected All"
    } else if (filter.length < options.length) {
      return filter.join(", ")
    } else {
      return ""
    }
    // setTheArray([...theArray, newElement]);
  }

  const debounce = (func, wait) => {
    let timerId
    return (...args) => {
      if (timerId) clearTimeout(timerId)
      timerId = setTimeout(() => {
        func(...args)
      }, wait)
    }
  }

  function handleChange(event) {
    console.log(event)
  }

  return (
    <div className={styles.container}>
      <style jsx>{`
        ::placeholder {
          color: var(--gray-400, #98a2b3);
          font-size: 14px;
          line-height: 20px;
        }
      `}</style>
      <div
        className={styles.box}
        onClick={() => {
          setIsOpen(!isOpen)
        }}
      >
        <div className={styles.dropbox}>
          {filter.length < 1 ? (
            <div className={styles.placeholder}> Select... </div>
          ) : (
            <div className={styles.label}>{selectedFormat()}</div>
          )}
          <div className={styles.image}>
            {isOpen ? (
              <Image
                alt="/icons/dropdownOpen.svg"
                src={"/icons/dropdownOpen.svg"}
                width={8}
                height={4}
                style={{ marginRight: "14px" }}
              />
            ) : (
              <Image
                alt="/icons/dropdownClose.svg"
                src={"/icons/dropdownClose.svg"}
                width={8}
                height={4}
                style={{ marginRight: "14px" }}
              />
            )}
          </div>
        </div>
      </div>
      {isOpen ? (
        <div
          className={`${styles.modal}`}
          style={{ position: "absolute", zIndex: 1 }}
        >
          <div className={`${styles.modalContent}`}>
            <div className={`${styles.inputBox}`}>
              <Image
                alt="/icons/searchIcon.svg"
                src={"/icons/searchIcon.svg"}
                width={20}
                height={20}
                style={{ marginRight: "14px" }}
              />
              <input
                style={{
                  width: "70%",
                  height: "100%",
                  border: "none",
                  outline: "none",
                  fontSize: "16px",
                  lineHeight: "24px",
                }}
                onChange={(e) => handleChange(e)}
                placeholder="Search"
              />
            </div>
            <div className={`${styles.containerList}`}>
              {optionFilter.map((item, index) => (
                <CheckBoxItem
                  text={item.label}
                  active={item.active}
                  key={index}
                  updateFieldChanged={updateFieldChanged(index)}
                />
              ))}
            </div>
            <div className={`${styles.btn}`}>Add to Filter</div>
          </div>
        </div>
      ) : null}
      {/* <MultiSelect
        options={options}
        value={filter !== [] ? filter : {}}
        onChange={setFilter}
        required={true}
      /> */}
    </div>
  )
}
