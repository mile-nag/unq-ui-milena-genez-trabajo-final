import Dialog from "./Dialog";
import { TURN_SECONDS } from "../utils/gameRules";

const RulesDialog = ({ onClose }) => {
  return (
    <Dialog
      title="Ayuda: cómo se juega"
      icon="info"
      onClose={onClose}
      actions={
        <button type="button" className="btn98" onClick={onClose} autoFocus>
          Entendido
        </button>
      }
    >
      <ol className="rules-list">
        <li>Escribí cualquier palabra para empezar.</li>
        <li>
          Cada palabra nueva tiene que empezar con la última letra de la
          anterior.
        </li>
        <li>No se pueden repetir palabras.</li>
        <li>Cada letra suma 1 punto.</li>
        <li>
          Tenés {TURN_SECONDS} segundos por turno. Cada palabra válida reinicia el tiempo.
        </li>
      </ol>
    </Dialog>
  );
};

export default RulesDialog;
