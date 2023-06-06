import { MultiSelect } from "react-multi-select-component";
import styles from "./multipleSelect.module.css";

export const MultipleSelect = ({ options, filter, setFilter }) => {
  return (
    <div className={`${styles.box}`}>
      <MultiSelect
        options={options}
        value={filter !== [] ? filter : {}}
        onChange={setFilter}
        required={true}
      />
    </div>
  );
};
