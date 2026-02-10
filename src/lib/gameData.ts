export const TOPICS = [
  { name: "Famous Places", emoji: "🗺️" },
  { name: "Surnames", emoji: "👤" },
  { name: "Hollywood Actors", emoji: "🎬" },
  { name: "Animals", emoji: "🐾" },
  { name: "Food & Drinks", emoji: "🍕" },
  { name: "Sports", emoji: "⚽" },
  { name: "Music Artists", emoji: "🎵" },
  { name: "Countries", emoji: "🌍" },
  { name: "Car Brands", emoji: "🚗" },
  { name: "TV Shows", emoji: "📺" },
  { name: "Video Games", emoji: "🎮" },
  { name: "Fruits", emoji: "🍎" },
  { name: "Colors", emoji: "🎨" },
  { name: "Professions", emoji: "👷" },
  { name: "Superheroes", emoji: "🦸" },
  { name: "Clothing Items", emoji: "👗" },
  { name: "Musical Instruments", emoji: "🎸" },
  { name: "Desserts", emoji: "🍰" },
  { name: "Cartoon Characters", emoji: "🧸" },
  { name: "Capital Cities", emoji: "🏛️" },
];

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function getRandomDuration(): number {
  return Math.floor(Math.random() * 16 + 5) * 1000; // 5-20 seconds
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
