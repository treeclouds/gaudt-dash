import style from "./switchButton.module.css"

const SwitchButton = ({
  items,
  pos,
  setPos,
  congestion,
  setTime1,
  setTime2,
}) => {
  return (
    <div className={`${style.box}`}>
      {items.map((item, index) => (
        <div
          className={`${style.btn}  ${
            index === pos ? style.active : style.nonActive
          }`}
          key={index}
          onClick={() => {
            if (congestion) {
              setTime1()
              setTime2()
            }
            setPos(index)
          }}
        >
          {item}
        </div>
      ))}
    </div>
  )
}

export default SwitchButton
