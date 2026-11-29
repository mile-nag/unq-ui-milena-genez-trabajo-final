import { useState } from "react";
import { DEFAULT_ALIAS, LEADERBOARD_SIZE } from "./utils/gameRules";
import { addScore, getLastAlias, getLeaderboard, saveLastAlias } from "./storage/leaderboard";
import Leaderboard from "./components/Leaderboard";
import Game from "./components/Game";
import RulesDialog from "./components/RulesDialog";
import RestartDialog from "./components/RestartDialog";
import "./App.css";
import Window from "./components/Window";

const App = () => {
  const [gameNumber, setGameNumber] = useState(1);
  const [leaderboard, setLeaderboard] = useState(getLeaderboard);
  const [lastAlias, setLastAlias] = useState(getLastAlias);
  const [showRules, setShowRules] = useState(false);
  const [isRankingHidden, setIsRankingHidden] = useState(false);
  const [hasGameStarted, setHasGameStarted] = useState(false);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);

  const toggleRanking = () => {
    setIsRankingHidden((prev) => !prev );
  };

  const startNewGame = () => {
    setGameNumber((prev) => prev + 1);
    setHasGameStarted(false);
    setShowRestartConfirm(false);
  };

  const handleNewGame = () => {
    setShowRestartConfirm(true);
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
              menu={
                <>
                  <button type="button" className="win-menu-btn" onClick={handleNewGame} disabled={!hasGameStarted} data-tooltip={hasGameStarted ? undefined : "Empezá una partida primero"} >
                    <u>J</u>uego nuevo
                  </button>
                  <button type="button" className="win-menu-btn" onClick={() => setShowRules(true)}>
                    <u>A</u>yuda: reglas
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
              />
            </Window>
          </div>

          <div className="col-lg-4" hidden={isRankingHidden}>
            <Window
              title="TOP_10.EXE"
              onMinimize={toggleRanking}
            >
              <Leaderboard results={leaderboard} size={LEADERBOARD_SIZE} />
            </Window>
          </div>
        </div>
      </main>

      <footer className="win taskbar">
        <span className="btn98 taskbar-start" aria-hidden="true" data-tooltip="No disponible">
          <img src="/start-icon.svg" alt="" width="20" height="15" />
          Inicio
        </span>
        <span className="sunken taskbar-item" data-tooltip="No disponible">PALABRAS</span>
        <button
          type="button"
          className={`taskbar-item ${isRankingHidden ? "win" : "sunken"}`}
          aria-pressed={!isRankingHidden}
          onClick={toggleRanking}
        >
          TOP_10
        </button>
      </footer>

      {showRules && <RulesDialog onClose={() => setShowRules(false)} />}
      {showRestartConfirm && (
        <RestartDialog onConfirm={startNewGame} onCancel={() => setShowRestartConfirm(false)} />
      )}
    </div>
  );
};

export default App;
