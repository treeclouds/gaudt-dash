import Image from "next/image"
import styles from "./layer.module.css"
import { useEffect, useState } from "react"

const Filter = ({
  options,
  value,
  setValue,
  searchBar = "hidden",
  setCount,
  count,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [filteredData, setFilteredData] = useState([])

  useEffect(() => {
    setFilteredData(options)
  }, [options])

  function filter(_search) {
    const fData = [
      ...options.filter(
        (d) => d.value.toLowerCase().indexOf(_search.toLowerCase()) != -1
      ),
    ]
    return fData
  }

  function handleChange(event) {
    if (event.length > 0) {
      setSearch(event)
      const data = filter(event)
      setFilteredData(data)
    } else {
      setSearch("")
      setFilteredData(options)
    }
  }

  function handleSelect(event) {
    if (count >= 0) {
      setCount(count + 1)
    }
    setValue([event])
    setIsOpen(false)
    setSearch("")
    setFilteredData(options)
  }

  return (
    <>
      <div
        className={`${styles.container} ${
          isOpen ? styles.active : styles.nonActive
        }`}
        onClick={() => {
          setIsOpen(!isOpen)
          setSearch("")
          setFilteredData(options)
        }}
      >
        <div className={`${styles.dropDown}`}>
          {value[0].label.length < 1 ? (
            <div className={styles.placeholder}> Layer </div>
          ) : (
            <div className={styles.label}>{value[0].label}</div>
          )}
          <div className={styles.image}>
            {isOpen ? (
              <Image
                alt="/icons/dropdownOpen.svg"
                src={"/icons/dropdownOpen.svg"}
                width={12}
                height={12}
                style={{ marginRight: "14px" }}
              />
            ) : (
              <Image
                alt="/icons/dropdownClose.svg"
                src={"/icons/dropdownClose.svg"}
                width={12}
                height={12}
                style={{ marginRight: "14px" }}
              />
            )}
          </div>
        </div>
      </div>
      {isOpen ? (
        <div className={`${styles.dropDownContainer}`}>
          <div className={`${styles.dropDownContent}`}>
            {searchBar !== "hidden" ? (
              <div className={`${styles.searchBar}`}>
                <div className={`${styles.searchIcon}`}>
                  <Image
                    alt="/icons/searchIcon.svg"
                    src={"/icons/searchIcon.svg"}
                    width={20}
                    height={20}
                  />
                </div>
                <div className={`${styles.labelSearch}`}>
                  <input
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none",
                      outline: "none",
                      fontSize: "16px",
                      color: "#101828",
                      fontWeight: "400",
                    }}
                    onChange={(e) => handleChange(e.target.value)}
                    value={search}
                    placeholder={`Select`}
                  />
                </div>
              </div>
            ) : null}
            <div className={`${styles.listItem}`}>
              {filteredData.map((item, index) => {
                return (
                  <div style={{ width: "100%" }} key={index}>
                    {value[0].label === item.label ? (
                      <div className={`${styles.contentActive}`}>
                        <div className={`${styles.labelActive}`}>
                          {item.label}
                        </div>
                        <div className={`${styles.imageCheck}`}>
                          <Image
                            alt="/icons/affordability/check.svg"
                            src={"/icons/affordability/check.svg"}
                            width={14}
                            height={14}
                          />
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`${styles.contentItem}`}
                        onClick={() => {
                          handleSelect(item, index)
                        }}
                      >
                        {item.label}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default Filter
