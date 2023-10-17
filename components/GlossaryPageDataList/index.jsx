import React, { useState } from "react";
import { Wrapper } from "./element";
import Modal from "@mui/material/Modal";

const GlossaryList = ({ list }) => {
  const [modal, setModal] = useState(false);
  const sortedArray = list.sort((a, b) => {
    const nameA = a.title.toLowerCase();
    const nameB = b.title.toLowerCase();

    if (nameA < nameB) return -1;
    if (nameA > nameB) return 1;
    return 0;
  });
  const groupedEntries = sortedArray.reduce((acc, entry) => {
    const firstLetter = entry.title[0].toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(entry);
    return acc;
  }, {});

  // const handleOpenModal = () => {
  //   setModal(true);
  // };
  const handleClose = () => {
    setModal(false);
  };
  let style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 577,
    padding: 20,
    backgroundColor: "white",
    border: "none",
  };
  let styleBtn = {
    display: "flex",
    gap: "1rem",
    flexDirection: "row",
    justifyContent: "flex-end",
  };
  return (
    <Wrapper>
      {Object.keys(groupedEntries).length > 0 ? (
        Object.keys(groupedEntries).map((val) => {
          return (
            <div key={val}>
              <h1>{val}</h1>
              {groupedEntries[val].map((val, index) => {
                return (
                  <div key={index} className="card-section">
                    <p className="t16-bold">{val.title} </p>
                    <p className="t14-regular">{val.description}</p>
                  </div>
                );
              })}
            </div>
          );
        })
      ) : (
        <div style={{ display: "grid", placeSelf: "center" }}>Not found</div>
      )}

      {/* <div className="last-item-section">
        <div>Interested in learning more about our methodology?</div>
        <div
          className="button-base button-primary t14-semibold"
          onClick={handleOpenModal}
        >
          Learn More
        </div>
      </div> */}

      <Modal
        open={modal}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div style={style}>
          <p id="modal-modal-title" className="t16-semibold">Learn Methodology</p>
          <p id="modal-modal-description" className="t14-regular">
            Send us a request and once we receive your request, we will promptly
            share the relevant documents and resources with you via email.
          </p>
          <div style={styleBtn}>
            <div class="button-base button-cancel" onClick={handleClose}>
              Cancel
            </div>
            <div class="button-base button-primary">Request</div>
          </div>
        </div>
      </Modal>
    </Wrapper>
  );
};

export default GlossaryList;
