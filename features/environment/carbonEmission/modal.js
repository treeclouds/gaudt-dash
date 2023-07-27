import React from "react"
import styles from "./modal.module.css"
import Image from "next/image"
import { useState } from "react"
import DropDownSearch from "../../../components/inputs/dropDownSearch"
import { useEffect } from "react"

export const ModalCompare = ({
  visible,
  setvisible,
  isCompareSummary,
  setIsCompareSummary,
}) => {
  const [open1, setopen1] = useState(false)
  const [open2, setopen2] = useState(false)
  useEffect(() => {
    console.log(visible)
  }, [visible])

  return (
    <>
      {visible ? (
        <div className={`${styles.modal}`}>
          <div className={`${styles.modalContent}`}>
            <span className={`${styles.textBolder}`}>Compare Map</span>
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
                  <DropDownSearch label="Origin" />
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
                  <DropDownSearch label="Origin" />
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
                }}
              >
                Cancel
              </div>
              <div
                className={`${styles.apply}`}
                onClick={() => {
                  setvisible(false)
                  setIsCompareSummary(true)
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
