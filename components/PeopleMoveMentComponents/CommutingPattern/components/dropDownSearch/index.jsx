import { useState, useEffect } from "react";
import styles from "./dropDown.module.css";
import Image from "next/image";
const DropDownSearch = ({
  isOpen,
  listData,
  handleOpen,
  handleClose,
  label,
  setData,
  data,
  icon,
  globalSummary,
  searchByDropdown,
  setSearchByDropdown
}) => {
  // This hook fo
  const [tempListdata, setTempListData] = useState("");
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const defaultValue =
    globalSummary && globalSummary.length > 0
      ? globalSummary[label === "Origin" ? 0 : 1]
      : "";

  useEffect(() => {
    if (data) {
      // ["id", "name", "lat", "long"]
      setSearch(data?.[1]);
    } else {
      setSearch("");
    }

    const cleanData = listData?.map((subArray) =>
      subArray?.map((item) =>
        typeof item === "string" ? removeHalte(item) : item
      )
    );
    setTempListData(cleanData);
    setFilteredData(cleanData);
  }, [listData, data]);

  function handleClick(_value) {
    setSearch(_value[1]);
    setData(_value);
    handleClose();
    setSearchByDropdown(true)
  }

  function filter(_search) {
    const fData = [
      ...tempListdata.filter(
        (d) => d?.[1].toLowerCase().indexOf(_search.toLowerCase()) != -1
      ),
    ];
    return fData;
  }

  function handleChange(event) {
    setSearchByDropdown(true)
    if (event.length > 0) {
      setSearch(event);
      const data = filter(event);
      setFilteredData(data);
    } else if (event.length === 0) {
      setSearch("");
      setFilteredData(tempListdata);
    } else {
      setSearch("");
      setFilteredData(tempListdata);
    }
  }

  function removeHalte(_data) {
    return String(_data)
      .replace(/HALTE|- NONBRT| STASIUN|- BRT|"|'/g, "")
      .trim();
  }

  return (
    <div className={styles.dropDownSearch}>
      <style jsx>{`
        ::placeholder {
          color: var(--gray-400, #98a2b3);
          font-size: 14px;
          line-height: 20px;
        }
      `}</style>
      {tempListdata ? (
        <div
          className={`${isOpen ? styles.dropBoxActive : styles.dropBox}`}
          onClick={() => {
            handleOpen();
          }}
        >
          <input
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              outline: "none",
              fontSize: "14px",
            }}
            onChange={(e) => {
              try {
                handleChange(e.target.value);
              } catch (error) {
                console.log(error);
              }
            }}
            value={
              search === "" || searchByDropdown === false
                ? defaultValue
                : search
            }
            placeholder={`Select ${label}`}
          />
          <div className={styles.image}>
            {isOpen ? (
              <Image
                alt={icon ? icon : "/icons/dropdownOpen.svg"}
                src={icon ? icon : "/icons/dropdownOpen.svg"}
                width={13}
                height={13}
                style={{ marginRight: "14px" }}
              />
            ) : (
              <Image
                alt={icon ? icon : "/icons/dropdownClose.svg"}
                src={icon ? icon : "/icons/dropdownClose.svg"}
                width={13}
                height={13}
                style={{ marginRight: "14px" }}
              />
            )}
          </div>
        </div>
      ) : (
        <></>
      )}

      <div style={{ position: "relative" }}>
        {isOpen ? (
          <div style={{ position: "absolute", zIndex: 1, width: "100%" }}>
            {filteredData?.length > 0 ? (
              <div className={styles.containerList}>
                {filteredData &&
                  filteredData?.map((val, index) => {
                    return (
                      <div
                        className={`${styles.itemList}`}
                        key={index}
                        onClick={() => {
                          handleClick(val);
                        }}
                      >
                        <Image
                          alt="/icons/affordability/location.svg"
                          src={"/icons/affordability/location.svg"}
                          width={12}
                          height={12}
                          style={{ marginRight: "14px" }}
                        />
                        <div className={`${styles.textList}`}>
                          {removeHalte(val?.[1])}
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <div className={`${styles.notFound}`}>
                <p>Data Not Found</p>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default DropDownSearch;
