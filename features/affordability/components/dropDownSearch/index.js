import Image from "next/image";
import styles from "./dropDownSearch.module.css";
import { useEffect, useState } from "react";
import { formatSubstring } from "../../../../utils/formatter";

const DropDownSearch = ({
  isOpen,
  listData,
  handleOpen,
  handleClose,
  label,
  setData,
  data,
  icon,
  compared,
}) => {
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (data) {
      setSearch(data.WADMKD);
    }
    setFilteredData(listData);
  }, [listData, data]);

  function filter(_search) {
    const fData = [
      ...listData.filter(
        (d) =>
          d.properties.WADMKD.toLowerCase().indexOf(_search.toLowerCase()) != -1
      ),
    ];
    return fData;
  }

  function handleChange(event) {
    if (event.length > 0) {
      setSearch(event);
      const data = filter(event);
      setFilteredData(data);
    } else if (event.length === 0) {
      setSearch("");
      setFilteredData(listData);
    } else {
      setSearch("");
      setFilteredData(listData);
    }
  }

  function handleClick(_value) {
    setSearch(_value?.properties.WADMKD);
    setData(_value.properties);
    handleClose();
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
          value={search ? search : data?.properties?.WADMKD}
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
                          {val?.properties?.WADMKD}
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
