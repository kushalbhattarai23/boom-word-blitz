import { useEffect, useState } from "react";
import { playBoom } from "@/lib/sounds";

interface BoomScreenProps {
  players: string[];
  eliminatedPlayer: string;
  onSelectEliminatedPlayer: (player: string) => void;
  onContinue: () => void;
}

export default function BoomScreen({ players, eliminatedPlayer, onSelectEliminatedPlayer, onContinue }: BoomScreenProps) {
  const [phase, setPhase] = useState<"boom" | "result">("boom");

  useEffect(() => {
    playBoom();

    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200, 100, 300]);
    }

    const timer = setTimeout(() => setPhase("result"), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-8 shake-boom">
      {phase === "boom" ? (
        <div className="animate-boom text-center">
          <div className="text-[120px] leading-none mb-4">💥</div>
          <h1 className="text-display text-7xl text-secondary" style={{ textShadow: "0 0 40px hsl(0, 85%, 50%, 0.8)" }}>
            BOOM!
          </h1>
        </div>
      ) : (
        <div className="text-center animate-boom w-full max-w-md">
          <div className="text-6xl mb-4">💀</div>
          <p className="text-muted-foreground font-body font-bold text-sm uppercase tracking-widest mb-2">Who got eliminated?</p>

          <div className="grid gap-3 mb-8">
            {players.map((player) => {
              const isSelected = eliminatedPlayer === player;
              return (
                <button
                  key={player}
                  onClick={() => onSelectEliminatedPlayer(player)}
                  className={`py-3 px-4 rounded-lg font-display text-xl transition ${
                    isSelected ? "bg-secondary text-secondary-foreground" : "bg-card hover:bg-muted"
                  }`}
                >
                  {player}
                </button>
              );
            })}
          </div>

          <button onClick={onContinue} className="btn-fire text-xl disabled:opacity-50" disabled={!eliminatedPlayer}>
            Next Round ▶
          </button>
        </div>
      )}
    </div>
  );
}
