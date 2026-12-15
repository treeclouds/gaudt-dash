import Image from "next/image";
import styles from "./dropDownSearch.module.css";
import { useEffect, useState } from "react";
import { getPeopleMovementListFunction } from "../../../api/saga";
import { Wrapper } from "./element";
import { formatSubstring } from "../../../utils/formatter";

import { useSharedState } from "../../../context/SharedStateContext";

const DropDownSearch = ({ setZoomData }) => {
  const [search, setSearch] = useState("");
  const [dataSuggestion, setDataSuggestion] = useState([]);
  const [isOpen, setIsopen] = useState(false);
  const { sharedValue } = useSharedState();

  useEffect(() => {
    const ListZoom = async function () {
      const results = await getPeopleMovementListFunction(sharedValue);
      if (results.status === 200) {
        setDataSuggestion(results?.data);
        setSearch(results.data[0].title);
        setZoomData(results.data[0].url_html);
      }
    };
    ListZoom();
  }, []);

  const handleOpen = () => {
    setIsopen(true);
  };
  const handleClose = () => {
    setIsopen(false);
  };
  const handleClick = async (value) => {
    setSearch(value.title);
    handleClose();
    setZoomData(value.url_html);
  };

  const imageSrc = isOpen ? "/icons/dropdownOpen.svg" : "/icons/drop.svg";
  const imageAlt = isOpen ? "/icons/dropdownOpen.svg" : "/icons/drop.svg";
  const functionImg = !isOpen ? handleOpen : handleClose;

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
        <div className={`${isOpen ? styles.dropBoxActive : styles.dropBox}`}>
          <input
            className="text-search"
            onChange={(e) => {
              // handleChange(e.target.value);
            }}
            value={search}
            placeholder="Proptech Selection"
            onClick={() => {
              handleOpen();
            }}
          />

          <div className={styles.image}>
            <Image
              alt={imageAlt}
              src={imageSrc}
              width={10}
              height={10}
              onClick={functionImg}
            />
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
                          className={
                            search === val.title
                              ? `${styles.itemActive}`
                              : `${styles.itemList}`
                          }
                          key={index}
                          onClick={() => {
                            handleClick(val);
                          }}
                        >
                          <div>
                            <label className={`t14-bold`}>
                              {formatSubstring(val.title, 25)}
                            </label>
                          </div>
                          <div>
                            {search === val.title ? (
                              <Image
                                alt="/icons/affordability/check.svg"
                                src={"/icons/affordability/check.svg"}
                                width={12}
                                height={12}
                                style={{ marginRight: "14px" }}
                              />
                            ) : null}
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
    </Wrapper>
  );
};

export default DropDownSearch;
