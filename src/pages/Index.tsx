import { useGameState } from "@/hooks/useGameState";
import SetupScreen from "@/components/SetupScreen";
import RoundStartScreen from "@/components/RoundStartScreen";
import PlayingScreen from "@/components/PlayingScreen";
import BoomScreen from "@/components/BoomScreen";
import WinnerScreen from "@/components/WinnerScreen";

const Index = () => {
  const {
    state,
    addPlayer,
    removePlayer,
    startGame,
    startPlaying,
    passToNext,
    triggerBoom,
    setEliminatedPlayer,
    nextRound,
    resetGame,
  } = useGameState();

  switch (state.phase) {
    case "setup":
      return (
        <SetupScreen
          players={state.players}
          onAddPlayer={addPlayer}
          onRemovePlayer={removePlayer}
          onStartGame={startGame}
        />
      );
    case "roundStart":
      return (
        <RoundStartScreen
          topic={state.currentTopic}
          currentPlayer={state.alivePlayers[state.currentPlayerIndex]}
          round={state.round}
          playersLeft={state.alivePlayers.length}
          onStart={startPlaying}
        />
      );
    case "playing":
      return (
        <PlayingScreen
          currentPlayer={state.alivePlayers[state.currentPlayerIndex]}
          topic={state.currentTopic}
          timerDuration={state.timerDuration}
          onPass={passToNext}
          onBoom={triggerBoom}
        />
      );
    case "boom":
      return (
        <BoomScreen
          players={state.alivePlayers}
          eliminatedPlayer={state.eliminatedPlayer}
          onSelectEliminatedPlayer={setEliminatedPlayer}
          onContinue={nextRound}
        />
      );
    case "winner":
      return (
        <WinnerScreen
          winner={state.winner}
          onPlayAgain={resetGame}
        />
      );
    default:
      return null;
  }
};

export default Index;
