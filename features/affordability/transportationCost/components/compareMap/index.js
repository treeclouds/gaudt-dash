import FilterCompare from "../../../components/filterCompare";
import styles from "./compareMap.module.css";

const CompareMap = ({isCompare, setIsCompare}) => {
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.map}`}>
        <FilterCompare setIsCompare={setIsCompare}/>
      </div>
      <div className={`${styles.map}`}>
        <FilterCompare setIsCompare={setIsCompare}/>
      </div>
    </div>
  );
};

export default CompareMap;
