import Dialog from "./Dialog";

const RestartDialog = ({ onConfirm, onCancel }) => {
  return (
    <Dialog
      title="Juego nuevo"
      icon="warning"
      onClose={onCancel}
      actions={
        <>
          <button type="button" className="btn98" onClick={onConfirm}>
            Aceptar
          </button>
          <button
            type="button"
            className="btn98"
            onClick={onCancel}
            autoFocus
          >
            Cancelar
          </button>
        </>
      }
    >
      <p>La partida actual se va a perder.</p>
      <p>¿Querés empezar un juego nuevo?</p>
    </Dialog>
  );
};

export default RestartDialog;