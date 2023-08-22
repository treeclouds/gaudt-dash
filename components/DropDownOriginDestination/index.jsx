import { useEffect, useState } from "react";
import styles from "./dropDownOriginDestination.module.css";
import Image from "next/image";

// Props list data
// listData = [
//     {
//         "WADMKC": "PADEMANGAN",
//         "WADMKD": "ANCOL",
//         "WADMKK": "JAKARTA UTARA",
//         "coordinates": [
//             106.83434422351404,
//             -6.12385959744592
//         ],
//         "zoomlevel": 12
//     },
// ]

const DropDownOriginDestination = ({
  listData,
  handleOpen,
  data,
  setData,
  label,
}) => {
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    console.log("LIST DATA", listData);
    setFilteredData(listData);
  }, [listData]);


  function filter(_search) {
    const fData = [
      ...listData.filter(
        (d) => d.properties.WADMKD.toLowerCase().indexOf(_search.toLowerCase()) != -1
      ),
    ]
    return fData
  }
  
  function handleChange(event) {
    if (event.length > 0) {
      setSearch(event);
      const data = filter(event);
      setFilteredData(data);
    } else {
      setSearch("");
      setFilteredData(listData);
    }
  }

  function handleClick(_value) {
    console.log("VALUE =>", _value);
    const temp = {
      longitude: _value.properties.centroid.lng,
      latitude: _value.properties.centroid.lat,
      WADMKD: _value.properties.WADMKD,
      OBJECTID: _value.properties.OBJECTID,
      price: 0,
    };
    setData(temp);
    setSearch(_value.properties.WADMKD + ", " + _value.properties.WADMKK);
  }

  return (
    <div className={`dropdown ${styles.container}`}>
      <style jsx>{`
        .dropdown {
          height: 100%;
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
        ::placeholder {
          color: var(--gray-400, #98a2b3);
          font-size: 14px;
          line-height: 20px;
        }
      `}</style>
      <div
        className={`${styles.btn}`}
        id="dropdownMenuButton1"
        data-bs-toggle="dropdown"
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
          placeholder={`Select ${label ? label : ""}`}
        />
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
                      {val?.properties?.WADMKD}, {val?.properties?.WADMKK}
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
    </div>
  );
};

export default DropDownOriginDestination;
