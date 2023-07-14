import style from "./switchButton.module.css"

export const SwitchButton = ({ items, pos, setPos }) => {
  return (
    <div className={`${style.box}`}>
      {items.map((item, index) => (
        <div
          className={`${style.btn}  ${index === pos ? style.active : null}`}
          key={index}
          onClick={() => setPos(index)}
        >
          {item}
        </div>
      ))}
    </div>
  )
}

export default SwitchButton;