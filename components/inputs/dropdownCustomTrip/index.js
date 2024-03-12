import Image from "next/image";
import styles from "./dropdown.module.css";
import React from "react";
import Chip from "@mui/material/Chip";
import TagFacesIcon from "@mui/icons-material/TagFaces";
import { styled } from "@mui/material/styles";
import { formatSubstring } from "../../../utils/formatter";
import { ChipWrapper } from "./element";
import AddIcon from "@mui/icons-material/Add";
import Button from "@mui/material/Button";
const DropDownCustom = ({
  name,
  // items,
  setValue,
  placeholder,
  falseTrue,
  setFalseTrue,
  menu,
  handleApply,
  OriginDestination,
  setCustomValue,
  chipData,
  setChipData,
  setApplyCustomSelection,
  applyCustomSelection,
}) => {
  let items = [
    "All Nodes",
    "Transportation Only",
    "Point of interest only",
    "Custom",
  ];

  const [openOption, setOpenOption] = React.useState(false);
  const [isDropdownOpen, setDropdownOpen] = React.useState(true); //bootstrap behavior dropdown
  const handleDelete = (chipToDelete) => () => {
    if (chipData.length < 3) {
      alert("Minimum have at least 2 Nodes");
    } else {
      setChipData((chips) =>
        chips.filter((chip) => chip.key !== chipToDelete.key)
      );
    }
  };

  const addNewChip = (type, value) => {
    const latestKey = chipData[chipData.length - 1].key;
    const newKey = latestKey + 1;

    const newChip = { key: newKey, label: type, value: value };

    setChipData([...chipData, newChip]);
    setOpenOption(false);
  };
  const handleButtonAdd = () => {
    setDropdownOpen(false);
    setOpenOption(true);
  };
  const handleApplyChip = () => {
    setDropdownOpen(true);
    setOpenOption(false);
    setApplyCustomSelection(!applyCustomSelection);
  };
  return (
    <div className={`dropdown ${styles.container}`}>
      <style jsx>{`
        .dropdown {
          height: 105%;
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
      `}</style>
      <div
        className={`${styles.btn}`}
        id="dropdownMenuButton1"
        data-bs-toggle={isDropdownOpen ? "dropdown" : undefined}
      >
        {name === "" || !name ? (
          <div className={styles.placeholder}>{placeholder}</div>
        ) : (
          <div className={`${styles.label} t14-medium`}>{name}</div>
        )}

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
        <p>Select Nodes</p>
        {items ? (
          items.map((data, index) => (
            <li key={index}>
              {data === name ? (
                <a
                  className={`dropdown-item ${styles.dropDownContentActive}`}
                  onClick={() => {
                    setValue(data);
                    setDropdownOpen(false);
                    if (typeof falseTrue === "boolean") {
                      setFalseTrue(!falseTrue);
                    }
                  }}
                >
                  <div>{data}</div>
                  <div className={`${styles.imageCheck}`}>
                    <Image
                      alt="/icons/affordability/check.svg"
                      src={"/icons/affordability/check.svg"}
                      width={14}
                      height={14}
                    />
                  </div>
                </a>
              ) : (
                <a
                  className={`dropdown-item ${styles.dropDownContent}`}
                  onClick={() => {
                    setValue(data);
                    setDropdownOpen(false);

                    if (handleApply) {
                      handleApply();
                    }
                    if (typeof falseTrue === "boolean") {
                      setFalseTrue(!falseTrue);
                    }
                  }}
                >
                  {data}
                </a>
              )}
              {index === 2 && <hr />}
            </li>
          ))
        ) : (
          <></>
        )}

        <div style={{ margin: "5% 0" }} />
        <ChipWrapper>
          {chipData.map((data) => {
            return (
              <div key={data.key}>
                <Chip
                  variant="outlined"
                  label={data.label}
                  onDelete={handleDelete(data)}
                  className="chipset-style t14-semibold"
                  disabled={name !== "Custom" || chipData?.length <3 }
                />
                <span className="text-to"> to</span>
              </div>
            );
          })}

          <div className="wrapper-add-section">
        
            <Chip
              className="addingChip-icon"
              variant="outlined"
              onDelete={handleButtonAdd}
              deleteIcon={<AddIcon />}
              disabled={chipData?.length > 4 || name !== "Custom"}
            />
            {openOption && (
              <div className="selection-section">
                <p onClick={() => addNewChip("Point of interest", "p")}>
                  Point of interest
                </p>
                <p onClick={() => addNewChip("Transportation", "t")}>
                  Transportation
                </p>
              </div>
            )}
          </div>
        </ChipWrapper>
        <div style={{ float: "right", marginRight: "1rem" }}>
          <Button variant="outlined" onClick={handleApplyChip}>
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DropDownCustom;
