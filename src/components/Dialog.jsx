import { useId } from "react";
import useDraggable from "../hooks/useDraggable";

const ICONS = {
  info: "bi-info-circle-fill",
  warning: "bi-exclamation-triangle-fill",
};

const Dialog = ({ title, icon = "info", onClose, actions, children }) => {
  const titleId = useId();
  const { style, handleProps } = useDraggable();

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div className="modal d-block bg-dark bg-opacity-50" onClick={onClose}>
      <div className="modal-dialog modal-dialog-centered">
        <section
          className="win dialog"
          style={style}
          role={icon === "warning" ? "alertdialog" : "dialog"}
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={handleKeyDown}
        >
          <div className="win-titlebar" {...handleProps}>
            <h2 id={titleId} className="dialog-title">
              {title}
            </h2>
            <button
              type="button"
              className="win-title-btn"
              aria-label="Cerrar"
              onClick={onClose}
            >
              x
            </button>
          </div>
          <div className="win-body dialog-body">
            <i
              className={`bi ${ICONS[icon]} dialog-icon dialog-icon-${icon}`}
              aria-hidden="true"
            />
            <div className="dialog-content">{children}</div>
          </div>
          <div className="dialog-actions">{actions}</div>
        </section>
      </div>
    </div>
  );
};

export default Dialog;
