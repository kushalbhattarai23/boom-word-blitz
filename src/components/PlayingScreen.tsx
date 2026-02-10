import { useEffect, useRef, useState } from "react";
import { Bomb } from "lucide-react";
import { playTick } from "@/lib/sounds";

interface PlayingScreenProps {
  currentPlayer: string;
  topic: { name: string; emoji: string };
  timerDuration: number;
  onPass: () => void;
  onBoom: () => void;
}

export default function PlayingScreen({ currentPlayer, topic, timerDuration, onPass, onBoom }: PlayingScreenProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef(Date.now());
  const [bombScale, setBombScale] = useState(1);
  const [ticking, setTicking] = useState(false);

  // Start hidden countdown
  useEffect(() => {
    startTimeRef.current = Date.now();

    timerRef.current = setTimeout(() => {
      onBoom();
    }, timerDuration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [timerDuration, onBoom]);

  // Tick-tock sound and visual tension
  useEffect(() => {
    let lastTickTime = 0;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const progress = Math.min(elapsed / timerDuration, 1);

      if (progress > 0.7) {
        setTicking(true);
      }

      // Tick sound: interval decreases as progress increases
      const tickInterval = progress > 0.7 ? 200 : progress > 0.4 ? 500 : 1000;
      const now = Date.now();
      if (progress > 0.2 && now - lastTickTime > tickInterval) {
        playTick(progress);
        lastTickTime = now;
      }

      const pulse = 1 + Math.sin(Date.now() / (300 - progress * 200)) * 0.05 * (1 + progress * 2);
      setBombScale(pulse);
    }, 50);

    return () => clearInterval(interval);
  }, [timerDuration]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-6">
      <div className="text-center">
        <p className="text-muted-foreground font-body font-bold text-sm uppercase tracking-widest mb-1">Topic</p>
        <p className="text-display text-2xl text-accent">
          {topic.emoji} {topic.name}
        </p>
      </div>

      <div
        className="my-4 transition-transform"
        style={{ transform: `scale(${bombScale})` }}
      >
        <div className={`relative ${ticking ? "pulse-bomb" : ""}`}>
          <Bomb className="w-32 h-32 text-primary drop-shadow-[0_0_30px_hsl(24,100%,55%,0.5)]" />
          {ticking && (
            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary animate-ping" />
          )}
        </div>
      </div>

      <div className="text-center">
        <p className="text-muted-foreground font-body font-bold text-sm uppercase tracking-widest mb-2">Current Player</p>
        <h1 className="text-display text-5xl text-foreground">{currentPlayer}</h1>
        <p className="text-muted-foreground font-body font-semibold mt-2">
          Say a word & pass the phone! 📱
        </p>
      </div>

      <p className="text-muted-foreground/60 font-body text-xs mt-4 uppercase tracking-widest">
        Pass the phone after saying a word! 📱
      </p>
    </div>
  );
}
