import Image from "next/image";
import styles from "./dropDownSearch.module.css";
import { useEffect, useState } from "react";
import { getNewGoodCitySuggestionFunction } from "../../../api/saga";
import { Wrapper } from "./element";
import { useSharedState } from "../../../context/SharedStateContext";
const DropDownSearch = ({
  globalArea,
  isOpen,
  setIsopen,
  setSearching,
  setArea,
  setSearchPoint,
  userClickMap,
  setUserClickMap,
}) => {
  const [search, setSearch] = useState("");
  const [dataSuggestion, setDataSuggestion] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const { sharedValue, cityDetail } = useSharedState();
  const level = sharedValue === "singapore" ? "subzone" : "nta";

  useEffect(() => {
    if (search !== "") {
      const ListLocation = async function () {
        const results = await getNewGoodCitySuggestionFunction(
          sharedValue,
          level
        );
        if (results.status === 200) {
          setDataSuggestion(results.data.locations);
        }
      };
      ListLocation();
    }
  }, [search]);

  useEffect(() => {
    setInputValue(
      userClickMap
        ? globalArea?.ntaname || globalArea?.SUBZONE_N || ""
        : search.name || ""
    );
  }, [userClickMap, globalArea, search]);

  function handleChange(event) {
    setInputValue(event);
    setIsopen(true);
    if (event.length > 0) {
      setSearch(event);
    } else {
      setSearch("");
    }
  }

  const handleOpen = () => {
    setIsopen(true);
  };
  const handleClose = () => {
    setIsopen(false);
  };
  const handleClick = (value) => {
    setSearching(value.name);
    setSearch(value);
    setArea(value);
    handleClose();
    setSearchPoint(value.coordinates);
    setUserClickMap(false);
    setInputValue("");
  };

  return (
    <Wrapper>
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
            className="text-search"
            onChange={(e) => {
              handleChange(e.target.value);
            }}
            value={inputValue ? inputValue : search.name}
            onClick={(e) => {
              e.target.select();
              setUserClickMap(false);
            }}
          />

          <div className={styles.image}>
            <Image
              alt={"/icons/magni.svg"}
              src={"/icons/magni.svg"}
              width={20}
              height={20}
            />
          </div>
        </div>
        <div style={{ position: "relative" }}>
          {isOpen && search.length > 0 ? (
            <div style={{ position: "absolute", zIndex: 1, width: "100%" }}>
              {dataSuggestion?.length > 0 ? (
                <div className={styles.containerList}>
                  {dataSuggestion &&
                    dataSuggestion
                      ?.filter(
                        (val) =>
                          val?.name
                            ?.toLowerCase()
                            ?.includes(search.toLowerCase()) ||
                          val?.code
                            ?.toLowerCase()
                            ?.includes(search.toLowerCase())
                      )
                      ?.map((val, index) => {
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
                            {sharedValue === "singapore" ? (
                              <div>
                                <label className="t12-medium">
                                  {val?.name}
                                </label>
                              </div>
                            ) : (
                              <div>
                                <label className={`t14-bold`}>
                                  {val?.code}
                                </label>
                                <br />
                                <label className="t12-medium">
                                  {val?.name}
                                </label>
                              </div>
                            )}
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
    </Wrapper>
  );
};

export default DropDownSearch;
