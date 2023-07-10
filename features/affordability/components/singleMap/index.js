import { useState } from "react";
import FilterComponent from "../filterAffordability";
import styles from "./singleMap.module.css";

const SingleMap = ({isCompare, setIsCompare}) => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className={`${styles.container}`}>
      <FilterComponent openModal={openModal} setOpenModal={setOpenModal} setIsCompare={setIsCompare}/>
    </div>
  );
};

export default SingleMap;
