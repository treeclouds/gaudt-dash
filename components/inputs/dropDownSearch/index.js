import Image from "next/image";
import styles from "./dropDownSearch.module.css";

const DropDownSearch = ({ isOpen, handleOpen }) => {
  return (
    <div>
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
          fontSize: "16px",
          lineHeight: "24px",
        }}
        // onChange={(e) => handleChange(e)}
      />
      <div className={styles.image}>
        {isOpen ? (
          <Image
            alt="/icons/dropdownOpen.svg"
            src={"/icons/dropdownOpen.svg"}
            width={13}
            height={13}
            style={{ marginRight: "14px" }}
          />
        ) : (
          <Image
            alt="/icons/dropdownClose.svg"
            src={"/icons/dropdownClose.svg"}
            width={13}
            height={13}
            style={{ marginRight: "14px" }}
          />
        )}
      </div>
      
    </div>
    {isOpen ? <div className={styles.containerList}></div> : null}
    </div>
    
  );
};

export default DropDownSearch;
