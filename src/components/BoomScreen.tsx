import { useEffect, useState } from "react";
import { playBoom } from "@/lib/sounds";

interface BoomScreenProps {
  eliminatedPlayer: string;
  onContinue: () => void;
}

export default function BoomScreen({ eliminatedPlayer, onContinue }: BoomScreenProps) {
  const [phase, setPhase] = useState<"boom" | "result">("boom");

  useEffect(() => {
    // Play boom sound
    playBoom();

    // Vibrate if available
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
        <div className="text-center animate-boom">
          <div className="text-6xl mb-4">💀</div>
          <p className="text-muted-foreground font-body font-bold text-lg uppercase tracking-widest mb-2">Eliminated</p>
          <h2 className="text-display text-5xl text-secondary mb-8">{eliminatedPlayer}</h2>
          <button onClick={onContinue} className="btn-fire text-xl">
            Next Round ▶
          </button>
        </div>
      )}
    </div>
  );
}
