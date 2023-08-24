import styles from "./switchContent1.module.css"

export const SwitchContent1 = ({ items, pos, setPos }) => {
  return (
    <div className={`${styles.box}`}>
      {items.map((item, index) => (
        <div
          className={`
            ${styles.btn}  
            ${index === pos ? styles.active : styles.notActive}
            ${
              index === pos
                ? styles.current
                : index === pos - 1
                ? styles.left
                : index === pos + 1
                ? styles.right
                : index === items.length - 1
                ? styles.last
                : styles.common
            }
          `}
          key={index}
          onClick={() => setPos(index)}
        >
          <div className={`${index === pos ? styles.textActive : styles.text}`}>
            {item}
          </div>
        </div>
      ))}
    </div>
  )
}
