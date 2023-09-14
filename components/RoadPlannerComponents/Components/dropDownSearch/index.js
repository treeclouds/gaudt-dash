import Image from "next/image";
import styles from "./dropDownSearch.module.css";
import { useEffect, useState } from "react";
import { getDataAccessibilityFunction } from "../../../../api/saga";

const DropDownSearch = ({
  isOpen,
  setIsOpen,
  setOrigin,
  handleOpen,
  handleClose,
  label,
  setDestination,
  data,
  icon,
  origin,
  destination,
  isClick,
  startAddress,
  endAddress
}) => {
  const [search, setSearch] = useState("");
  const [dataSuggestion, setDataSuggestion] = useState([]);
  const token =
    "pk.eyJ1Ijoic2VhcmNoLW1hY2hpbmUtdXNlci0xIiwiYSI6ImNrNnJ6bDdzdzA5cnAza3F4aTVwcWxqdWEifQ.RFF7CVFKrUsZVrJsFzhRvQ";

  useEffect(() => {
    if (search !== "") {
      const ListLocation = async function () {
        const stringWithoutSpaces = search?.replace(/ /g, "%20");
        let payload = {
          name: stringWithoutSpaces || "",
          token: token,
        };
        const results = await getDataAccessibilityFunction(payload);
        if (results) {
          setDataSuggestion(results?.data?.features);
        }
      };
      ListLocation();
    }
  }, [search]);

  function handleChange(event) {
    setIsOpen(true);
    if (event.length > 0) {
      setSearch(event);
    } else {
      setSearch("");
    }
  }

  const handleClick = (value) => {
    setSearch(value.text);
    handleClose();
    const updatedViewPort = {
      latitude: value?.center[1],
      longitude: value?.center[0],
      zoom: 13,
      name: value.text,
    };
    if (label === "Origin") {
      setOrigin(updatedViewPort);
    } else {
      setDestination(updatedViewPort);
    }
  };

  const getLabel = () => {
    if (search !== "") {
      return search;
    } else if (isClick ===false && label === "Destination" && destination !== null) {
      return destination?.name;
    } else if (isClick ===false && label === "Origin" && origin !== null) {
      return origin?.name;
    } 
     else if(isClick && startAddress&& label === "Origin"){
      return startAddress
    } 
     else if(isClick && endAddress && label === "Destination"){
      return endAddress
    }
  };

  const handleSelectAll = (id)=>{
    const inputElement = document.getElementById(id); // Replace 'myInput' with the actual element ID or use a different method to select the element
    if (inputElement) {
      inputElement.select();
    }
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
          onChange={(e) => handleChange(e.target.value)}
          onClick={()=>handleSelectAll(`textfield_${label}`)}
          value={getLabel()}
          id={`textfield_${label}`}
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
        {isOpen && search.length > 0 ? (
          <div style={{ position: "absolute", zIndex: 1, width: "100%" }}>
            {dataSuggestion?.length > 0 ? (
              <div className={styles.containerList}>
                {dataSuggestion &&
                  dataSuggestion?.map((val, index) => {
                    return (
                      <div
                        className={`${styles.itemList}`}
                        key={index}
                        onClick={() => {
                          handleClick(val);
                        }}
                      >
                        <div>
                          <Image
                            alt="/icons/affordability/location.svg"
                            src={"/icons/affordability/location.svg"}
                            width={12}
                            height={12}
                            style={{ marginRight: "14px" }}
                          />
                        </div>
                        <div>
                          <label className={`t14-bold`}>{val.text}</label>
                          <br />
                          <label className="t12-medium">{val.place_name}</label>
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
