import styles from "./checkBoxItem.module.css";

export const CheckboxItem = ({ text, active, updateFieldChanged }) => {
  return (
    <div className={`${styles.container}`} onClick={updateFieldChanged}>
      {active ? (
        <label className={`${styles.checkBox}`}>
          <input type="checkbox" checked="checked"/>
          <span className={`${styles.checkmark}`}></span>
        </label>
      ) : (
        <label className={`${styles.checkBox}`}>
          <input type="checkbox" />
          <span className={`${styles.checkmark}`}></span>
        </label>
      )}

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
