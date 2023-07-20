import styles from "./checkBoxItem.module.css";

export const CheckBoxItem = ({ text, updateFieldChanged }) => {
  return (
    <div className={`${styles.container}`}>
      <label className={`${styles.checkBox}`} onClick={updateFieldChanged}>
          <input type="checkbox"/>
          <span className={`${styles.checkmark}`}></span>
        </label>
      <div className={`${styles.label}`}>{text}</div>
      {/* {active ? (
        <label className={`${styles.checkBox}`}> 
          <input type="checkbox" />
          <span className={`${styles.checkmark}`}></span>
        </label>
      ) : (
        <label className={`${styles.checkBox}`}>
          <input type="checkbox" />
          <span className={`${styles.checkmark}`}></span>
        </label>
      )} */}
      {/* <div className={`${styles.label}`}>{text}</div> */}
    </div>
  );
};
