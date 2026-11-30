import { useState, useRef } from "react";
import { DEFAULT_ALIAS, LEADERBOARD_SIZE } from "./utils/gameRules";
import { addScore, getLastAlias, getLeaderboard, saveLastAlias } from "./storage/leaderboard";
import Leaderboard from "./components/Leaderboard";
import Game from "./components/Game";
import Dialog from "./components/Dialog";
import RulesDialog from "./components/RulesDialog";
import RestartDialog from "./components/RestartDialog";
import "./App.css";
import Window from "./components/Window";
import Clock from "./components/Clock";

const App = () => {
  const [gameNumber, setGameNumber] = useState(1);
  const [leaderboard, setLeaderboard] = useState(getLeaderboard);
  const [lastAlias, setLastAlias] = useState(getLastAlias);
  const [showRules, setShowRules] = useState(false);
  const [isRankingHidden, setIsRankingHidden] = useState(false);
  const [hasGameStarted, setHasGameStarted] = useState(false);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const [layoutKey, setLayoutKey] = useState(0);
  const resetDesktop = () => {
    setLayoutKey((prev) => prev + 1);
    setIsRankingHidden(false);
  };

  const toggleRanking = () => {
    setIsRankingHidden((prev) => !prev);
  };

  const startNewGame = () => {
    setGameNumber((prev) => prev + 1);
    setHasGameStarted(false);
    setShowRestartConfirm(false);
  };

  const handleNewGame = () => {
    setShowRestartConfirm(true);
  };

  const wordInputRef = useRef(null);
  const focusWordInput = () => wordInputRef.current?.focus();

  const closeRules = () => {
    setShowRules(false);
    focusWordInput();
  };

  const cancelRestart = () => {
    setShowRestartConfirm(false);
    focusWordInput();
  };

  const closeAbout = () => {
    setShowAbout(false);
    focusWordInput();
  };

  const handleSaveScore = ({ alias, score, wordCount }) => {
    const updatedLeaderboard = addScore({
      alias: alias || DEFAULT_ALIAS,
      score,
      wordCount,
      date: new Date().toISOString(),
    });

    setLeaderboard(updatedLeaderboard);

    saveLastAlias(alias);
    setLastAlias(alias);
  };

  return (
    <div className="desktop">
      <main className="container-fluid desktop-content py-4">
        <h1 className="visually-hidden">Palabras Encadenadas</h1>

        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            <Window
              title="PALABRAS_ENCADENADAS.EXE"
              resetKey={layoutKey}
              menu={
                <>
                  <button
                    type="button"
                    className="win-menu-btn"
                    onClick={handleNewGame}
                    disabled={!hasGameStarted}
                    data-tooltip={
                      hasGameStarted ? undefined : "Empezá una partida"
                    }
                  >
                    <u>J</u>uego nuevo
                  </button>
                  <button
                    type="button"
                    className="win-menu-btn"
                    onClick={() => setShowRules(true)}
                  >
                    <u>A</u>yuda: reglas
                  </button>
                  <button
                    type="button"
                    className="win-menu-btn"
                    onClick={() => setShowAbout(true)}
                  >
                    A<u>c</u>erca de
                  </button>
                </>
              }
            >
              <Game
                key={gameNumber}
                leaderboard={leaderboard}
                lastAlias={lastAlias}
                onSaveScore={handleSaveScore}
                onPlayAgain={startNewGame}
                onStart={() => setHasGameStarted(true)}
                wordInputRef={wordInputRef}
              />
            </Window>
          </div>

          <div className="col-lg-4" hidden={isRankingHidden}>
            <Window
              title="TOP_10.EXE"
              resetKey={layoutKey}
              onMinimize={toggleRanking}
            >
              <Leaderboard results={leaderboard} size={LEADERBOARD_SIZE} />
            </Window>
          </div>
        </div>
      </main>

      <footer className="win taskbar">
        <span
          className="btn98 taskbar-start"
          aria-hidden="true"
          data-tooltip="No disponible"
        >
          <img src="/start-icon.svg" alt="" width="20" height="15" />
          Inicio
        </span>
        <span className="sunken taskbar-item" data-tooltip="No disponible">
          PALABRAS
        </span>
        <button
          type="button"
          className={`taskbar-item ${isRankingHidden ? "win" : "sunken"}`}
          aria-pressed={!isRankingHidden}
          onClick={toggleRanking}
        >
          TOP_10
        </button>
        <button
          type="button"
          className="win taskbar-item taskbar-reset"
          onClick={resetDesktop}
          aria-label="Restaurar ventanas"
        >
          <i className="bi bi-window-stack" aria-hidden="true" />
          <span className="d-none d-sm-inline">Restaurar ventanas</span>
        </button>
        <Clock />
      </footer>

      {showRules && <RulesDialog onClose={closeRules} />}
      {showRestartConfirm && (
        <RestartDialog onConfirm={startNewGame} onCancel={cancelRestart} />
      )}
      {showAbout && (
        <Dialog
          title="Acerca de Palabras Encadenadas"
          onClose={closeAbout}
          actions={
            <button
              type="button"
              className="btn98"
              onClick={closeAbout}
              autoFocus
            >
              Aceptar
            </button>
          }
        >
          <p className="leaderboard-title">Palabras Encadenadas</p>
          <p>TFI Construcción de Interfaces de Usuario</p>
          <p>Universidad Nacional de Quilmes</p>
        </Dialog>
      )}
    </div>
  );
};

export default App;
