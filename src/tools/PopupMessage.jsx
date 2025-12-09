import React from "react";
import { createPortal } from "react-dom";
import "./popup.css";

const PopupMessage = ({ popup, closePopup  }) => {
  if (!popup.visible) return null;

  return createPortal(
    <div
      className={`popup-message popup-${popup.type}`}
      style={{
        top: popup.position.top - 5,
        left: popup.position.left,
      }}>

      <span>{popup.text}</span>

      <button className="popup-close-btn" onClick={closePopup } >
        ✕
      </button>
    </div>,
    document.body
  );
};

export default PopupMessage;
