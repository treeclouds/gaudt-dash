import { useState } from "react";
import FilterComponent from "../../../components/filterAffordability";
import styles from "./singleMap.module.css";
import ModalCompareMap from "../../../components/modalCompareMap";

const SingleMap = ({isCompare, setIsCompare}) => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className={`${styles.container}`}>
      <FilterComponent openModal={openModal} setOpenModal={setOpenModal} setIsCompare={setIsCompare}/>
    </div>
  );
};

export default SingleMap;
