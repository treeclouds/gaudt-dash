import React from "react"
import styles from "./modal.module.css"
import Image from "next/image"
import { useState } from "react"
import DropDownSearch from "../../../components/inputs/dropDownSearch"
import { useEffect } from "react"

export const ModalCompare = ({
  visible,
  setvisible,
  setIsCompareSummary,
  isOpenLayer1,
  isOpenLayer2,
  data,
  handleOpenOrigin1,
  handleOpenOrigin2,
  handleCloseDropDown1,
  handleCloseDropDown2,
  setLayer1,
  setLayer2,
  layer1,
  layer2,
}) => {
  const [open1, setopen1] = useState(false)
  const [open2, setopen2] = useState(true)
  const [warning, setWarning] = useState("")
  useEffect(() => {}, [visible])

  return (
    <>
      {visible ? (
        <div className={`${styles.modal}`}>
          <div className={`${styles.modalContent}`}>
            <span className={`${styles.textBolder}`}>Compare Map</span>
            {warning.length > 0 ? (
              <>
                <br />
                {warning}
              </>
            ) : (
              ""
            )}
            <div className={`${styles.content}`}>
              <div
                className={`${styles.layer1}`}
                onClick={() => setopen1(!open1)}
              >
                Layer 1
                <Image
                  alt={`/icons/dropdown${open1 ? "Open" : "Close"}.svg`}
                  src={`/icons/dropdown${open1 ? "Open" : "Close"}.svg`}
                  width={13}
                  height={13}
                  style={{ marginRight: "14px" }}
                />
              </div>
              {open1 ? (
                <div className={`${styles.selectRoad}`}>
                  <span className={`${styles.textBold}`}>Select Road</span>
                  <DropDownSearch
                    isOpen={isOpenLayer1}
                    handleOpen={handleOpenOrigin1}
                    handleClose={handleCloseDropDown1}
                    listData={data}
                    label="Road"
                    setData={setLayer1}
                    data={layer1}
                  />
                </div>
              ) : (
                <></>
              )}
              <div
                className={`${open2 ? styles.layer2Click : styles.layer2}`}
                onClick={() => setopen2(!open2)}
              >
                Layer 2
                <Image
                  alt={`/icons/dropdown${open2 ? "Open" : "Close"}.svg`}
                  src={`/icons/dropdown${open2 ? "Open" : "Close"}.svg`}
                  width={13}
                  height={13}
                  style={{ marginRight: "14px" }}
                />
              </div>
              {open2 ? (
                <div className={`${styles.selectRoad2}`}>
                  <span className={`${styles.textBold}`}>Select Road</span>
                  <DropDownSearch
                    isOpen={isOpenLayer2}
                    handleOpen={handleOpenOrigin2}
                    handleClose={handleCloseDropDown2}
                    listData={data}
                    label="Road"
                    setData={setLayer2}
                    data={layer2}
                    compared={true}
                  />
                </div>
              ) : (
                <></>
              )}
            </div>
            <div className={`${styles.cancelApply}`}>
              <div
                className={`${styles.cancel}`}
                onClick={() => {
                  setvisible(false)
                  setWarning("")
                  setLayer2()
                }}
              >
                Cancel
              </div>
              <div
                className={`${styles.apply}`}
                onClick={() => {
                  function doSet() {
                    setvisible(false)
                    setIsCompareSummary(true)
                    setWarning("")
                  }
                  layer2 === ""
                    ? setWarning("please fill the layer 2")
                    : doSet()
                }}
              >
                Apply
              </div>
            </div>
          </div>
        </div>
      ) : (
        <></>
      )}
    </>
  )
}
