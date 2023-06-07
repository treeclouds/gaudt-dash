import { MultiSelect } from "react-multi-select-component"
import styles from "./multipleSelect.module.css"

export const MultipleSelect = ({ options, filter, setFilter }) => {
  return (
    <div>
      <MultiSelect
        options={options}
        value={filter !== [] ? filter : {}}
        onChange={setFilter}
        required={true}
      />
    </div>
  )
}
