import { useState, useCallback } from "react";
import { TOPIC_CATEGORIES, type Topic, getTopicsByCategories, pickRandom, getRandomDuration, shuffleArray } from "@/lib/gameData";

export type GamePhase = "setup" | "roundStart" | "playing" | "boom" | "winner";

export interface GameState {
  players: string[];
  alivePlayers: string[];
  currentPlayerIndex: number;
  currentTopic: Topic;
  eliminatedPlayer: string;
  boomPlayerIndex: number;
  winner: string;
  phase: GamePhase;
  timerDuration: number;
  round: number;
  selectedCategories: string[];
}

const getSavedPlayers = (): string[] => {
  try {
    const saved = sessionStorage.getItem("bombword_players");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const getSavedCategories = (): string[] => {
  try {
    const saved = sessionStorage.getItem("bombword_categories");
    const categories = saved ? JSON.parse(saved) : TOPIC_CATEGORIES;
    if (!Array.isArray(categories)) {
      return TOPIC_CATEGORIES;
    }

    const validCategories = categories.filter((category) => TOPIC_CATEGORIES.includes(category));
    return validCategories.length ? validCategories : TOPIC_CATEGORIES;
  } catch {
    return TOPIC_CATEGORIES;
  }
};

const createInitialState = (): GameState => {
  const defaultTopics = getTopicsByCategories(TOPIC_CATEGORIES);

  return {
    players: getSavedPlayers(),
    alivePlayers: [],
    currentPlayerIndex: 0,
    currentTopic: defaultTopics[0],
    eliminatedPlayer: "",
    boomPlayerIndex: 0,
    winner: "",
    phase: "setup",
    timerDuration: 0,
    round: 0,
    selectedCategories: getSavedCategories(),
  };
};

export function useGameState() {
  const [state, setState] = useState<GameState>(createInitialState);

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
      const availableTopics = getTopicsByCategories(s.selectedCategories);
      if (!availableTopics.length) {
        return s;
      }

      const shuffled = shuffleArray(s.players);
      const topic = pickRandom(availableTopics);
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

      const availableTopics = getTopicsByCategories(s.selectedCategories);
      const eligibleTopics = availableTopics.filter((t) => t.name !== s.currentTopic.name);
      const topicPool = eligibleTopics.length ? eligibleTopics : availableTopics;
      const topic = pickRandom(topicPool);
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
    setState(createInitialState());
  }, []);

  const toggleCategory = useCallback((category: string) => {
    setState((s) => {
      const exists = s.selectedCategories.includes(category);
      const selectedCategories = exists
        ? s.selectedCategories.filter((item) => item !== category)
        : [...s.selectedCategories, category];

      sessionStorage.setItem("bombword_categories", JSON.stringify(selectedCategories));
      return { ...s, selectedCategories };
    });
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
    toggleCategory,
  };
}
