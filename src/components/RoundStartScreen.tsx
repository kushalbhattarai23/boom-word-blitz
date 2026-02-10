import { useEffect, useState } from "react";

interface RoundStartScreenProps {
  topic: { name: string; emoji: string };
  currentPlayer: string;
  round: number;
  playersLeft: number;
  onStart: () => void;
}

export default function RoundStartScreen({ topic, currentPlayer, round, playersLeft, onStart }: RoundStartScreenProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-8">
      <div className={`text-center transition-all duration-500 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <p className="text-muted-foreground font-body font-bold text-lg mb-1">
          Round {round} • {playersLeft} players left
        </p>

        <div className="my-8">
          <p className="text-muted-foreground font-body font-bold text-sm uppercase tracking-widest mb-2">Topic</p>
          <div className="card-dark inline-block px-8 py-4">
            <span className="text-5xl mb-2 block">{topic.emoji}</span>
            <h2 className="text-display text-4xl text-accent">{topic.name}</h2>
          </div>
        </div>

        <div className="my-8">
          <p className="text-muted-foreground font-body font-bold text-sm uppercase tracking-widest mb-2">Starting player</p>
          <h3 className="text-display text-3xl text-primary">{currentPlayer}</h3>
        </div>
      </div>

      <button onClick={onStart} className="btn-fire text-2xl">
        💣 GO!
      </button>
    </div>
  );
}
