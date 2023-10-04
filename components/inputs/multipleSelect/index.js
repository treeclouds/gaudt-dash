import { useState } from "react"
import styles from "./multipleSelect.module.css"
import Image from "next/image"

export const MultipleSelect = ({ options, filter, setFilter, congestion }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [optionFilter, setOptionFilter] = useState(options)
  const [isSelectedAll, setIsSelectedAll] = useState(false)

  function handleMultipleSelect(item, index) {
    let newArr = [...optionFilter]
    let filterTemp = [...filter]
    if (item.check) {
      newArr[index].check = false
      // var idx = filterTemp.indexOf(item)
      // filterTemp.splice(idx, 1)
      filterTemp = filterTemp.filter((a) => a.value !== item.value)
      setFilter(filterTemp)
      setIsSelectedAll(false)
    } else {
      // Handle if all selected
      if (filter.length === options.length - 1) {
        setIsSelectedAll(true)
      }
      newArr[index].check = true
      filterTemp.push(newArr[index])
      setFilter(filterTemp)
    }
  }

  function selectedFormat() {
    if (filter.length <= options.length) {
      const namesArray = filter.map((item) => item.label)
      return namesArray.join(", ")
    } else {
      return ""
    }
  }

  function handleSearch(_search) {
    const fData = [
      ...optionFilter.filter(
        (d) => d.label.toLowerCase().indexOf(_search.toLowerCase()) != -1
      ),
    ]
    return fData
  }

  function handleSearchIsEmpty() {
    let newArr = [...options]
    filter.map((item) => {
      var idx = newArr.findIndex((i) => i.label === item.label)
      if (idx >= 0) {
        newArr[idx].check = true
      }
    })
    return newArr
  }

  function handleChange(e) {
    if (e.length > 0) {
      setSearch(e)
      const data = handleSearch(e)
      setOptionFilter(data)
    } else {
      setSearch("")
      setOptionFilter(handleSearchIsEmpty())
    }
  }

  function handleSelectedAll() {
    if (isSelectedAll === true) {
      setIsSelectedAll(false)
      let temp = []
      optionFilter.forEach((item) => {
        item.check = false
        temp.push(item)
      })
      setOptionFilter(temp)
      setFilter([])
    } else {
      setIsSelectedAll(true)
      let temp = []
      optionFilter.forEach((item) => {
        item.check = true
        temp.push(item)
      })
      setOptionFilter(temp)
      setFilter(temp)
    }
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
        <div
          className={`${styles.dropbox} ${
            isOpen ? styles.dropboxActive : null
          }`}
        >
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
                width={13}
                height={13}
                style={{ marginRight: "5px" }}
              />
            ) : (
              <Image
                alt="/icons/dropdownClose.svg"
                src={"/icons/dropdownClose.svg"}
                width={13}
                height={13}
                style={{ marginRight: "5px" }}
              />
            )}
          </div>
        </div>
      </div>
      {isOpen ? (
        <div
          className={`${styles.modal}`}
          style={{ position: "absolute", zIndex: 1, width: "100%" }}
        >
          <div className={`${styles.modalContent}`}>
            {congestion ? (
              <></>
            ) : (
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
                  onChange={(e) => handleChange(e.target.value)}
                  placeholder="Search"
                />
              </div>
            )}
            <div
              className={`${
                congestion
                  ? styles.containerList - congestion
                  : styles.containerList
              }`}
            >
              {congestion ? (
                <></>
              ) : isSelectedAll ? (
                <div
                  className={`${styles.checkBoxItemActive}`}
                  onClick={() => {
                    handleSelectedAll()
                  }}
                >
                  <div className={`${styles.squareActive}`}>
                    <Image
                      alt="/icons/check.svg"
                      src={"/icons/check.svg"}
                      width={15}
                      height={15}
                    />
                  </div>
                  <div>Select All</div>
                </div>
              ) : (
                <div
                  className={`${styles.checkBoxItemActive}`}
                  onClick={() => {
                    handleSelectedAll()
                  }}
                >
                  <div className={`${styles.sqaure}`} />
                  <div>Select All</div>
                </div>
              )}

              {optionFilter.map((item, index) => {
                return (
                  <div className="mt-2" key={index}>
                    {item.check ? (
                      <div
                        className={`${styles.checkBoxItemActive}`}
                        onClick={() => {
                          handleMultipleSelect(item, index)
                        }}
                      >
                        <div className={`${styles.squareActive}`}>
                          <Image
                            alt="/icons/check.svg"
                            src={"/icons/check.svg"}
                            width={15}
                            height={15}
                          />
                        </div>
                        <div>{item.label}</div>
                      </div>
                    ) : (
                      <div
                        className={`${styles.checkBoxItemActive}`}
                        onClick={() => {
                          handleMultipleSelect(item, index)
                        }}
                      >
                        <div className={`${styles.sqaure}`} />
                        <div>{item.label}</div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <div
              className={`${styles.btn}`}
              onClick={() => {
                setIsOpen(false)
              }}
            >
              Add to Filter
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
