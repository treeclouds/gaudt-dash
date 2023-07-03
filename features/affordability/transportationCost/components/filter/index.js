import { useState } from "react";
import { MultipleSelect } from "../../../../../components/inputs/multipleSelect";
import styles from "./filter.module.css";
import DropDownCardAfforadbility from "../dropDownCardAfforadbility";

const Fillter = () => {
  const [filterTransport, setFilterTransport] = useState([]);
  const [isOpenOrigin, setIsOpenOrigin] = useState(false);
  const [isOpenMode, setIsOpenMode] = useState(false);
  
  function handleOpenOrigin() {
    setIsOpenOrigin(!isOpenOrigin);
    setIsOpenMode(false);
  }

  function handleOpenMode() {
    setIsOpenMode(!isOpenMode);
    setIsOpenOrigin(false);
    
  }

  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.leftContent}`}>
        <div className={`${styles.label}`}>Layer</div>
        <div className={`${styles.multiInput}`}>
          <DropDownCardAfforadbility
            label="Select Origin and Destination"
            filter={filterTransport}
            setFilter={setFilterTransport}
            isOpen={isOpenOrigin}
            handleOpen={handleOpenOrigin}
          />
          {/* <MultipleSelect
            options={[
              { label: "Pintu Besar Selatan", value: "Pintu Besar Selatan", active: false },
              { label: "Gajah Mada", value: "Gajah Mada", active: false },
              { label: "Majapahit", value: "Majapahit", active: false },
              { label: "Medan Merdeka Barat", value: "Medan Merdeka Barat", active: false },
              { label: "MH Thamrin", value: "MH Thamrin", active: false },
              { label: "Panglima Polim", value: "Panglima Polim", active: false },
              { label: "Pintu Besar Utara", value: "Pintu Besar Selatan", active: false },
              { label: "Gajah Muda", value: "Gajah Muda", active: false },
              { label: "H. Majapahit", value: "H. Majapahit", active: false },
              { label: "Jakarta Merdeka Barat", value: "Jakarta Merdeka Barat", active: false },
              { label: "Ir Thamrin", value: "Ir Thamrin", active: false },
              { label: "Panglima Hasim", value: "Panglima Hasim", active: false },
            ]}
            filter={filterTransport}
            setFilter={setFilterTransport}
          /> */}
        </div>
        <div className={`${styles.multiInput}`}>
          <DropDownCardAfforadbility
            label="Select Mode"
            filter={filterTransport}
            setFilter={setFilterTransport}
            isOpen={isOpenMode}
            handleOpen={handleOpenMode}
          />
          {/* <MultipleSelect
            options={[
              { label: "Pintu Besar Selatan", value: "car" },
              { label: "Gajah Mada", value: "bus" },
              { label: "Majapahit", value: "jet" },
              { label: "Medan Merdeka Barat", value: "car" },
              { label: "MH Thamrin", value: "bus" },
              { label: "Panglima Polim", value: "jet" },
              { label: "Pintu Besar Selatan", value: "car" },
              { label: "Gajah Mada", value: "bus" },
              { label: "Majapahit", value: "jet" },
              { label: "Medan Merdeka Barat", value: "car" },
              { label: "MH Thamrin", value: "bus" },
              { label: "Panglima Polim", value: "jet" },
  
            ]}
            filter={filterTransport}
            setFilter={setFilterTransport}
          /> */}
        </div>
      </div>
    </div>
  );
};

export default Fillter;
