import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";

interface WinnerScreenProps {
  winner: string;
  onPlayAgain: () => void;
}

export default function WinnerScreen({ winner, onPlayAgain }: WinnerScreenProps) {
  const [confetti, setConfetti] = useState<{ id: number; x: number; delay: number; emoji: string }[]>([]);

  useEffect(() => {
    const emojis = ["🎉", "🏆", "⭐", "🔥", "👑", "💎", "🎊"];
    const items = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    }));
    setConfetti(items);

    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100, 50, 200]);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-8 relative overflow-hidden">
      {/* Floating confetti */}
      {confetti.map((c) => (
        <div
          key={c.id}
          className="absolute text-3xl pointer-events-none animate-float-up"
          style={{
            left: `${c.x}%`,
            bottom: "-10%",
            animationDelay: `${c.delay}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
            animationIterationCount: "infinite",
          }}
        >
          {c.emoji}
        </div>
      ))}

      <div className="text-center z-10 animate-boom">
        <Trophy className="w-24 h-24 text-accent mx-auto mb-4 drop-shadow-[0_0_30px_hsl(45,100%,55%,0.5)]" />
        <p className="text-muted-foreground font-body font-bold text-lg uppercase tracking-widest mb-2">Winner!</p>
        <h1
          className="text-display text-6xl text-accent mb-8"
          style={{ textShadow: "0 0 40px hsl(45, 100%, 55%, 0.6)" }}
        >
          {winner}
        </h1>
        <div className="text-5xl mb-8">👑</div>

        <button onClick={onPlayAgain} className="btn-fire text-xl">
          🔄 Play Again
        </button>
      </div>
    </div>
  );
}
