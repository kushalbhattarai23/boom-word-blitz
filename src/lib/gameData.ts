export interface Topic {
  name: string;
  emoji: string;
  category: string;
}

const TOPIC_GROUPS: Array<{ category: string; topics: Array<Omit<Topic, "category">> }> = [
  {
    category: "People & Names",
    topics: [
      { name: "Common Surnames", emoji: "👤" },
      { name: "Nepali Surnames", emoji: "🇳🇵" },
      { name: "Friends' Nicknames", emoji: "😜" },
      { name: "Baby Names", emoji: "👶" },
      { name: "Uncle/Aunty Names", emoji: "👴" },
      { name: "Teacher Names", emoji: "👩‍🏫" },
      { name: "Cricketer Surnames", emoji: "🏏" },
      { name: "Bollywood Actor Names", emoji: "🎬" },
      { name: "Hollywood Actor Names", emoji: "🌟" },
      { name: "One-Word Celebrity Names", emoji: "💫" },
    ],
  },
  {
    category: "Kathmandu Places",
    topics: [
      { name: "Places in Kathmandu", emoji: "🏙️" },
      { name: "Chowks in Kathmandu", emoji: "🛕" },
      { name: "Areas Inside Ring Road", emoji: "🛣️" },
      { name: "Temples in Kathmandu", emoji: "⛩️" },
      { name: "Cafes in Kathmandu", emoji: "☕" },
      { name: "Malls in Kathmandu", emoji: "🏬" },
      { name: "Roads in Kathmandu", emoji: "🚦" },
    ],
  },
  {
    category: "Lalitpur Places",
    topics: [
      { name: "Places in Lalitpur", emoji: "🏘️" },
      { name: "Areas in Patan", emoji: "🗺️" },
      { name: "Temples in Lalitpur", emoji: "🛕" },
      { name: "Chowks in Lalitpur", emoji: "🏛️" },
      { name: "Cafes in Lalitpur", emoji: "☕" },
    ],
  },
  {
    category: "Bhaktapur Places",
    topics: [
      { name: "Places in Bhaktapur", emoji: "🏯" },
      { name: "Chowks in Bhaktapur", emoji: "🏛️" },
      { name: "Temples in Bhaktapur", emoji: "⛩️" },
      { name: "Old Streets of Bhaktapur", emoji: "🧱" },
    ],
  },
  {
    category: "Nepal General",
    topics: [
      { name: "Cities in Nepal", emoji: "🏙️" },
      { name: "Districts of Nepal", emoji: "🗺️" },
      { name: "Tourist Places in Nepal", emoji: "📸" },
      { name: "Hill Stations of Nepal", emoji: "⛰️" },
      { name: "Famous Lakes in Nepal", emoji: "🏞️" },
      { name: "Mountains of Nepal", emoji: "🏔️" },
      { name: "UNESCO Sites in Nepal", emoji: "🌍" },
    ],
  },
  {
    category: "School & College",
    topics: [
      { name: "School Items", emoji: "🎒" },
      { name: "Things in a Classroom", emoji: "📚" },
      { name: "Stationery Items", emoji: "✏️" },
      { name: "Exam Hall Items", emoji: "📝" },
      { name: "College Subjects", emoji: "🎓" },
      { name: "Teacher Excuses", emoji: "🤥" },
      { name: "Things Students Hate", emoji: "😤" },
      { name: "School Punishments", emoji: "😱" },
      { name: "School Uniform Items", emoji: "👔" },
    ],
  },
  {
    category: "Garden & Outdoor",
    topics: [
      { name: "Garden Tools", emoji: "🌱" },
      { name: "Flowers", emoji: "🌸" },
      { name: "Plants", emoji: "🌿" },
      { name: "Trees in Nepal", emoji: "🌳" },
      { name: "Fruits", emoji: "🍎" },
      { name: "Vegetables", emoji: "🥦" },
      { name: "Things Found in a Park", emoji: "🏞️" },
      { name: "Things in a Playground", emoji: "🛝" },
    ],
  },
  {
    category: "Daily Life",
    topics: [
      { name: "Things in a Kitchen", emoji: "🍳" },
      { name: "Things in a Bathroom", emoji: "🚿" },
      { name: "Things in a Bedroom", emoji: "🛏️" },
      { name: "Things in a Nepali House", emoji: "🏠" },
      { name: "Household Items", emoji: "🧹" },
      { name: "Cleaning Items", emoji: "🧽" },
      { name: "Electrical Appliances", emoji: "🔌" },
    ],
  },
  {
    category: "Food & Drink",
    topics: [
      { name: "Nepali Foods", emoji: "🍛" },
      { name: "Street Foods", emoji: "🌮" },
      { name: "Junk Foods", emoji: "🍔" },
      { name: "Snacks", emoji: "🍿" },
      { name: "Drinks", emoji: "🥤" },
      { name: "Ice Cream Flavors", emoji: "🍦" },
      { name: "Fast Food Items", emoji: "🍟" },
    ],
  },
  {
    category: "Travel & Transport",
    topics: [
      { name: "Vehicles", emoji: "🚗" },
      { name: "Bike Brands", emoji: "🏍️" },
      { name: "Car Brands", emoji: "🚘" },
      { name: "Public Transport in Nepal", emoji: "🚌" },
      { name: "Things Found in a Bus", emoji: "🚍" },
      { name: "Travel Items", emoji: "🧳" },
    ],
  },
  {
    category: "Modern & Chaotic",
    topics: [
      { name: "Mobile Apps", emoji: "📱" },
      { name: "Social Media Platforms", emoji: "📲" },
      { name: "Emojis", emoji: "😂" },
      { name: "Slang Words", emoji: "🗣️" },
      { name: "Internet Memes", emoji: "🤣" },
      { name: "YouTuber Names", emoji: "▶️" },
      { name: "Gaming Terms", emoji: "🎮" },
    ],
  },
  {
    category: "Chaos Mode",
    topics: [
      { name: "Words Starting With S", emoji: "🔤" },
      { name: "Words Starting With B", emoji: "🔤" },
      { name: "One-Word Answers Only", emoji: "☝️" },
      { name: "Nepali Words Only", emoji: "🇳🇵" },
      { name: "English Words Only", emoji: "🇬🇧" },
      { name: "Words With 7+ Letters", emoji: "📏" },
      { name: "Words Without A", emoji: "🚫" },
    ],
  },
  {
    category: "Friend-Group Gold",
    topics: [
      { name: "Things We Always Forget", emoji: "🤔" },
      { name: "Things We Fight About", emoji: "😡" },
      { name: "Things That Annoy Parents", emoji: "😤" },
      { name: "Things That Waste Time", emoji: "⏰" },
      { name: "Excuses for Being Late", emoji: "🕐" },
      { name: "Things That Get You Scolded", emoji: "😬" },
      { name: "Embarrassing Situations", emoji: "😳" },
    ],
  },
  {
    category: "Animals & Wild",
    topics: [
      { name: "Common Animals", emoji: "🐕" },
      { name: "Wild Animals", emoji: "🐯" },
      { name: "Farm Animals", emoji: "🐔" },
      { name: "Birds", emoji: "🦅" },
      { name: "Insects", emoji: "🐛" },
      { name: "Exotic Animals", emoji: "🦥" },
      { name: "Animals Found in Nepal", emoji: "🐒" },
    ],
  },
  {
    category: "Water Animals / Fish",
    topics: [
      { name: "Common Fish", emoji: "🐟" },
      { name: "Ocean Animals", emoji: "🦈" },
      { name: "Freshwater Animals", emoji: "🐸" },
      { name: "Mythical Sea Creatures", emoji: "🧜" },
      { name: "Shellfish", emoji: "🦞" },
      { name: "Aquatic Mammals", emoji: "🐋" },
    ],
  },
  {
    category: "Chaos & Insane",
    topics: [
      { name: "Things That Bite", emoji: "😬" },
      { name: "Creepy Crawlies", emoji: "🕷️" },
      { name: "Animals You Can't Spell", emoji: "🤯" },
      { name: "Tiny Animals", emoji: "🐜" },
      { name: "Gigantic Animals", emoji: "🐘" },
      { name: "Funny Animal Sounds", emoji: "🔊" },
      { name: "Animals That Could Kill You", emoji: "💀" },
      { name: "Weird Mythical Animals", emoji: "🦄" },
    ],
  },
  {
    category: "Random Chaos Words",
    topics: [
      { name: "Things in a Garbage Bin", emoji: "🗑️" },
      { name: "Things That Roll", emoji: "⚽" },
      { name: "Things That Stink", emoji: "🤢" },
      { name: "Things You Drop in Panic", emoji: "😱" },
      { name: "Things That Make Noise", emoji: "📢" },
      { name: "Things That Bite/Scratch/Chase", emoji: "🏃" },
      { name: "Weird Nepali Street Foods", emoji: "🥘" },
      { name: "Things That Break Easily", emoji: "💔" },
    ],
  },
];

export const TOPICS: Topic[] = TOPIC_GROUPS.flatMap((group) =>
  group.topics.map((topic) => ({ ...topic, category: group.category })),
);

export const TOPIC_CATEGORIES = TOPIC_GROUPS.map((group) => group.category);

export function getTopicsByCategories(categories: string[]): Topic[] {
  if (!categories.length) {
    return [];
  }

  const categorySet = new Set(categories);
  return TOPICS.filter((topic) => categorySet.has(topic.category));
}

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function getRandomDuration(): number {
  // Random duration between 15-45 seconds, with more variance
  const base = Math.floor(Math.random() * 31 + 15); // 15-45 seconds
  const jitter = Math.random() * 6 - 3; // ±3 seconds extra randomness
  return Math.round((base + jitter) * 1000);
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
