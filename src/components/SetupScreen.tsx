import { useState } from "react";
import { X, Plus, Bomb } from "lucide-react";

interface SetupScreenProps {
  players: string[];
  onAddPlayer: (name: string) => void;
  onRemovePlayer: (index: number) => void;
  onStartGame: () => void;
}

const PLAYER_COLORS = [
  "hsl(24, 100%, 55%)",
  "hsl(45, 100%, 55%)",
  "hsl(0, 85%, 50%)",
  "hsl(160, 70%, 45%)",
  "hsl(200, 80%, 55%)",
  "hsl(280, 70%, 55%)",
  "hsl(330, 80%, 55%)",
  "hsl(90, 70%, 45%)",
];

export default function SetupScreen({ players, onAddPlayer, onRemovePlayer, onStartGame }: SetupScreenProps) {
  const [name, setName] = useState("");

  const handleAdd = () => {
    const trimmed = name.trim();
    if (trimmed && !players.includes(trimmed)) {
      onAddPlayer(trimmed);
      setName("");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-8">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Bomb className="w-12 h-12 text-primary pulse-bomb" />
          <h1 className="text-display text-6xl text-foreground tracking-wider">
            BOMB<span className="text-primary">WORD</span>
          </h1>
        </div>
        <p className="text-muted-foreground text-lg font-body font-semibold">
          Don't get caught holding the bomb! 💥
        </p>
      </div>

      <div className="card-dark w-full max-w-sm">
        <h2 className="text-display text-2xl text-foreground mb-4">Add Players</h2>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Player name..."
            maxLength={15}
            className="flex-1 px-4 py-3 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground font-body font-bold text-lg outline-none focus:ring-2 focus:ring-primary transition-all"
          />
          <button
            onClick={handleAdd}
            disabled={!name.trim()}
            className="p-3 rounded-xl bg-primary text-primary-foreground disabled:opacity-30 transition-all hover:scale-105 active:scale-95"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-2 mb-6 max-h-60 overflow-y-auto">
          {players.map((p, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-muted/50"
              style={{ borderLeft: `4px solid ${PLAYER_COLORS[i % PLAYER_COLORS.length]}` }}
            >
              <span className="font-body font-extrabold text-lg text-foreground">{p}</span>
              <button onClick={() => onRemovePlayer(i)} className="text-muted-foreground hover:text-secondary transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
          {players.length === 0 && (
            <p className="text-muted-foreground text-center py-4 font-body">Add at least 2 players to start</p>
          )}
        </div>
      </div>

      <button
        onClick={onStartGame}
        disabled={players.length < 2}
        className="btn-fire disabled:opacity-30 disabled:cursor-not-allowed"
      >
        🔥 START GAME
      </button>
    </div>
  );
}
