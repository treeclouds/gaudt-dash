import Image from "next/image";
import styles from "./dropDownSearch.module.css";
import { useEffect, useState } from "react";
import {
  getCoordinateAccessibilityFunction,
  getDataAccessibilityFunction,
} from "../../../api/saga";
import { Wrapper } from "./element";
const DropDownSearch = ({
  setViewport,
  viewport,
  miniReload,
  isOpen,
  setIsopen,
}) => {
  const [search, setSearch] = useState("");
  const [dataSuggestion, setDataSuggestion] = useState([]);
  const [metaIdSuggestion, setMetaSuggestion] = useState(null);
  const token =
    "pk.eyJ1Ijoic2VhcmNoLW1hY2hpbmUtdXNlci0xIiwiYSI6ImNrNnJ6bDdzdzA5cnAza3F4aTVwcWxqdWEifQ.RFF7CVFKrUsZVrJsFzhRvQ";
  const session = "434366f8-7e17-4f2a-a47e-285f150dc130";
  useEffect(() => {
    if (search !== "") {
      const ListLocation = async function () {
        let payload = {
          name: search || "",
          limit: 5,
          token: token,
          session: session,
        };
        const results = await getDataAccessibilityFunction(payload);
        if (results) {
          setDataSuggestion(results?.data?.suggestions);
        }
      };
      ListLocation();
    }
  }, [search]);

  useEffect(() => {
    miniReload(false);

    if (metaIdSuggestion) {
      const ListLocation = async function () {
        let payload = {
          metaID: metaIdSuggestion,
          token: token,
          session: session,
        };

        const results = await getCoordinateAccessibilityFunction(payload);
        if (results) {
          miniReload(true);
          let geo = results?.data?.features?.[0]?.geometry?.coordinates;

          setViewport({
            ...viewport,
            longitude: geo?.[0],
            latitude: geo?.[1],
          });
        }
      };
      ListLocation();
    }
  }, [metaIdSuggestion]);

  function handleChange(event) {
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
    setMetaSuggestion(value.mapbox_id);
    setSearch(value.name);
    handleClose();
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
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              outline: "none",
              fontSize: "14px",
            }}
            onChange={(e) => {
              handleChange(e.target.value);
            }}
            value={search}
            placeholder="Search location"
          />
          <div className={styles.image}>
            {isOpen ? (
              <Image
                alt={"/icons/dropdownOpen.svg"}
                src={"/icons/dropdownOpen.svg"}
                width={13}
                height={13}
                style={{ marginRight: "14px" }}
              />
            ) : (
              <Image
                alt={"/icons/dropdownClose.svg"}
                src={"/icons/dropdownClose.svg"}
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
                            <label className={`t14-bold`}>{val.name}</label>
                            <br />
                            <label className="t12-medium">
                              {val.place_formatted}
                            </label>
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
