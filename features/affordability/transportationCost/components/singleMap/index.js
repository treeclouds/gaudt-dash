import { useState } from "react";
import FilterComponent from "../../../components/filterAffordability";
import styles from "./singleMap.module.css";
import ModalCompareMap from "../../../components/modalCompareMap";

const SingleMap = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className={`${styles.container}`}>
      <FilterComponent openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
};

export default SingleMap;
