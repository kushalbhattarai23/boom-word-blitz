import { useState, useCallback } from "react";
import { TOPICS, pickRandom, getRandomDuration, shuffleArray } from "@/lib/gameData";

export type GamePhase = "setup" | "roundStart" | "playing" | "boom" | "winner";

export interface GameState {
  players: string[];
  alivePlayers: string[];
  currentPlayerIndex: number;
  currentTopic: { name: string; emoji: string };
  eliminatedPlayer: string;
  boomPlayerIndex: number;
  winner: string;
  phase: GamePhase;
  timerDuration: number;
  round: number;
}

const getSavedPlayers = (): string[] => {
  try {
    const saved = sessionStorage.getItem("bombword_players");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const initialState: GameState = {
  players: getSavedPlayers(),
  alivePlayers: [],
  currentPlayerIndex: 0,
  currentTopic: TOPICS[0],
  eliminatedPlayer: "",
  boomPlayerIndex: 0,
  winner: "",
  phase: "setup",
  timerDuration: 0,
  round: 0,
};

export function useGameState() {
  const [state, setState] = useState<GameState>(initialState);

  const addPlayer = useCallback((name: string) => {
    setState((s) => {
      const newPlayers = [...s.players, name];
      sessionStorage.setItem("bombword_players", JSON.stringify(newPlayers));
      return { ...s, players: newPlayers };
    });
  }, []);

  const removePlayer = useCallback((index: number) => {
    setState((s) => {
      const newPlayers = s.players.filter((_, i) => i !== index);
      sessionStorage.setItem("bombword_players", JSON.stringify(newPlayers));
      return { ...s, players: newPlayers };
    });
  }, []);

  const startGame = useCallback(() => {
    setState((s) => {
      const shuffled = shuffleArray(s.players);
      const topic = pickRandom(TOPICS);
      return {
        ...s,
        alivePlayers: shuffled,
        currentPlayerIndex: 0,
        currentTopic: topic,
        phase: "roundStart",
        timerDuration: getRandomDuration(),
        round: 1,
      };
    });
  }, []);

  const startPlaying = useCallback(() => {
    setState((s) => ({ ...s, phase: "playing" }));
  }, []);

  const passToNext = useCallback(() => {
    setState((s) => ({
      ...s,
      currentPlayerIndex: (s.currentPlayerIndex + 1) % s.alivePlayers.length,
    }));
  }, []);

  const triggerBoom = useCallback(() => {
    setState((s) => ({
      ...s,
      phase: "boom",
      boomPlayerIndex: s.currentPlayerIndex,
      eliminatedPlayer: "",
    }));
  }, []);

  const setEliminatedPlayer = useCallback((player: string) => {
    setState((s) => ({ ...s, eliminatedPlayer: player }));
  }, []);

  const nextRound = useCallback(() => {
    setState((s) => {
      if (!s.eliminatedPlayer) {
        return s;
      }

      const eliminatedIndex = s.alivePlayers.indexOf(s.eliminatedPlayer);
      const remaining = s.alivePlayers.filter((p) => p !== s.eliminatedPlayer);

      if (remaining.length === 1) {
        return { ...s, phase: "winner", winner: remaining[0], alivePlayers: remaining };
      }

      const topic = pickRandom(TOPICS.filter((t) => t.name !== s.currentTopic.name));
      const nextPlayerIndex = eliminatedIndex === -1 ? s.boomPlayerIndex % remaining.length : eliminatedIndex % remaining.length;

      return {
        ...s,
        alivePlayers: remaining,
        currentPlayerIndex: nextPlayerIndex,
        currentTopic: topic,
        phase: "roundStart",
        timerDuration: getRandomDuration(),
        eliminatedPlayer: "",
        round: s.round + 1,
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    setState(initialState);
  }, []);

  return {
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
  };
}
