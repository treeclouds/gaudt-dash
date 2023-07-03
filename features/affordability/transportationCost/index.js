import Fillter from "./components/filter";
import styles from "./transportationCost.module.css";

const TransportationCost = () => {
    return (
       <div className={`${styles.body}`}>
        <div className={`${styles.main}`}>
            <Fillter/>
        </div>
        <div className={`${styles.secondary}`}>
            BB
        </div>

       </div>
    )
}

export default TransportationCost;