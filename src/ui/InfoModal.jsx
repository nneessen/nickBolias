import React from "react";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { AgentProfile } from "../constants/agentProfile";

const InfoModal = ({ isOpen, onClose, stateInfo }) => {
  if (!isOpen || !stateInfo) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>{stateInfo.state}</h2>
        <p>
          Licensed Agent: {AgentProfile.firstName} {AgentProfile.lastName}
        </p>
        <p>License #: {stateInfo.stateLicenseNumber}</p>
        <p>Producer #: {stateInfo.npn}</p>
        <img
          src={stateInfo.licenseImage}
          alt={`${stateInfo.state} License`}
          style={{ maxWidth: "100%", height: "auto", marginTop: "20px" }}
        />
        <div style={styles.buttonContainer}>
          <button style={styles.button} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    textAlign: "center",
    maxWidth: "700px",
    width: "100%",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "20px",
  },
  button: {
    padding: "8px 16px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
  },
};

export default InfoModal;
