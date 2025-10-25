export const WELCOME_QUOTES = [
  "Every emotion is a messenger - what is yours telling you today? 🌟",
  "Your feelings are valid, your journey is unique, and you're exactly where you need to be! ✨",
  "Today is a new canvas - paint it with the colors of your emotions! 🎨",
  "Remember: You're not just surviving, you're growing with every feeling! 🌱",
  "Your emotional intelligence is your superpower - let's strengthen it together! 💪",
  "Every sunrise brings new possibilities for emotional discovery! 🌅",
  "You're the author of your emotional story - what chapter will you write today? 📖",
  "Feelings are like weather - they change, and that's perfectly okay! 🌈",
  "Your heart knows things your mind is still learning - trust the process! 💝",
  "Today's emotions are tomorrow's wisdom - embrace them all! 🦋"
];

export const PAGE_QUOTES = {
  emotionDetection: [
    "🔍 Detective mode: ON! Let's uncover the mystery of your emotions!",
    "🎭 Every emotion tells a story - what's yours saying today?",
    "🌟 You're about to discover something amazing about yourself!",
    "🎪 Welcome to the emotion circus - every feeling gets a spotlight!",
    "🔮 Time to peek into the crystal ball of your heart!"
  ],
  suggestions: [
    "💡 Plot twist: Your emotions come with their own instruction manual!",
    "🎯 Bullseye! Here are some targeted tips just for you!",
    "🎪 Step right up to the suggestion carnival - prizes for everyone!",
    "🌟 Your personal emotion GPS is calculating the best route forward!",
    "🎨 Time to paint your day with some colorful activities!"
  ],
  books: [
    "📚 Once upon a time, there was a reader who found the perfect book...",
    "🎭 Plot twist: These books are actually emotion superheroes in disguise!",
    "📖 Warning: These books may cause sudden bursts of wisdom and joy!",
    "🌟 Your next favorite book is hiding somewhere in this list!",
    "🎪 Welcome to the literary circus - every book is a star performer!"
  ],
  journal: [
    "✍️ Dear Diary... just kidding! This is way cooler than that!",
    "🎭 Your thoughts called - they want to be written down!",
    "🌟 Plot twist: Writing about feelings actually makes them feel better!",
    "📝 Your future self will thank you for these emotional breadcrumbs!",
    "🎨 Time to paint your thoughts with words!"
  ],
  chat: [
    "🤖 Beep boop! Just kidding - I'm way more fun than that!",
    "💬 Your personal emotion whisperer has entered the chat!",
    "🎭 Plot twist: This AI actually gets your feelings!",
    "🌟 Ready for some heart-to-heart conversation?",
    "🎪 Welcome to the most understanding chat in the digital universe!"
  ],
  activities: [
    "🎮 Game on! Time to level up your mood!",
    "🎨 Welcome to the fun zone - where stress comes to disappear!",
    "🎪 Step right up to the happiness arcade!",
    "🌟 Plot twist: Fun is actually a scientifically proven mood booster!",
    "🎭 Time to play your way to a better day!"
  ]
};

export const getRandomQuote = (category: keyof typeof PAGE_QUOTES): string => {
  const quotes = PAGE_QUOTES[category];
  return quotes[Math.floor(Math.random() * quotes.length)];
};

export const getRandomWelcomeQuote = (): string => {
  return WELCOME_QUOTES[Math.floor(Math.random() * WELCOME_QUOTES.length)];
};