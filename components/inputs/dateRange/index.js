import { DateRangePicker } from "rsuite";
import styles from "./dateRange.module.css";
export const InputDateRange = ({datetime}) => {
  return (
    <DateRangePicker
      className={`${styles.custom}`}
      value={datetime}
      onChange={(data) => setDatetime(data)}
      style={{ width: "100%", height: "100%" }}
      showOneCalendar
      format="dd-MM-yyyy"
      placeholder="select date"
    />
  );
};
