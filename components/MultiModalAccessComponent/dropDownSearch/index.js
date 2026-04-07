import Image from "next/image";
import styles from "./dropDownSearch.module.css";
import { useEffect, useState, useCallback } from "react";
import {
  getCoordinateAccessibilityFunction,
  getGoogleSuggestionFunction, // tambah ini
  getGooglePlaceDetailFunction, // tambah ini
  getDataAccessibilityFunction,
} from "../../../api/saga";
import { useSharedState } from "../../../context/SharedStateContext";
import { debounce } from "lodash";
import { Wrapper } from "./element";
const DropDownSearch = ({
  setViewport,
  isOpen,
  setIsopen,
  setMiniReload,
  locationClicked,
}) => {
  const [search, setSearch] = useState("");
  const [dataSuggestion, setDataSuggestion] = useState([]);
  const { sharedValue } = useSharedState();
  const token =
    "pk.eyJ1Ijoic2VhcmNoLW1hY2hpbmUtdXNlci0xIiwiYSI6ImNrNnJ6bDdzdzA5cnAza3F4aTVwcWxqdWEifQ.RFF7CVFKrUsZVrJsFzhRvQ";
  const fetchSuggestions = useCallback(
    debounce(async (value) => {
      if (value !== "") {
        const stringWithoutSpaces = value?.replace(/ /g, "%20");
        let payload = { name: stringWithoutSpaces || "" };

        const results = await getGoogleSuggestionFunction(payload, sharedValue);
        if (results) {
          setDataSuggestion(results?.data?.suggestions ?? []);
          setMiniReload(true);
        }
      }
    }, 300), // nunggu 300ms setelah user berhenti ngetik
    [sharedValue],
  );

  useEffect(() => {
    fetchSuggestions(search);

    return () => fetchSuggestions.cancel(); // cleanup
  }, [search, fetchSuggestions]);
  function handleChange(event) {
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
  const handleClick = async (value) => {
    setMiniReload(false);

    const placeId = value.placePrediction.placeId;
    const name = value.placePrediction.text.text;

    const detail = await getGooglePlaceDetailFunction(placeId);
    const lat = detail?.data?.location?.latitude;
    const lng = detail?.data?.location?.longitude;

    setSearch(name);
    handleClose();

    const updatedViewPort = {
      latitude: lat,
      longitude: lng,
      zoom: sharedValue === "singapore" ? 10.5 : 13,
    };
    setViewport(updatedViewPort);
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
            onFocus={(e) => e.target.select()}
            value={search}
            placeholder={locationClicked}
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
                  {dataSuggestion?.map((val, index) => {
                    return (
                      <div
                        className={`${styles.itemList}`}
                        key={index}
                        onClick={() => handleClick(val)}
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
                          <label className={`t14-bold`}>
                            {val.placePrediction.structuredFormat.mainText.text}
                          </label>
                          <br />
                          <label className="t12-medium">
                            {val.placePrediction.structuredFormat.secondaryText
                              ?.text ?? ""}
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                // tetap ada!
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
