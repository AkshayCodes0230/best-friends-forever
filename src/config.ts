// ==========================================
// ❤️ ANCHAL & KRISH - 1 YEAR FRIENDSHIP THEME CONFIG
// ==========================================
// 💡 Note to Krish: 
// You do NOT need to be a developer to edit this file!
// You can edit any text or numbers inside the quotation marks ("...") directly on GitHub.
// 
// How to Edit:
// 1. Log in to GitHub and open this file (src/config.ts).
// 2. Click the Pencil icon (Edit this file) in the top-right.
// 3. Edit dates, names, titles, descriptions or image file paths.
// 4. Scroll down, click the green "Commit changes..." button, and save.
// ==========================================

export const HEADER_CONFIG = {
  logoText: "❤️ Anchal & Krish",
  subtitle: "Our story of beautiful moments",
};

export const HERO_CONFIG = {
  titleLine1: "One Year of",
  titleHighlight: "Friendship ❤️",
  subtitle: "Anchal & Krish",
  quote: '"365 Days • Countless Memories • Infinite Smiles. A journey that started with a simple hello and turned into our favorite story."',
  exploreButtonText: "Explore Journey",
};

export const STATS_CONFIG = [
  { value: "365", label: "Days Together" },
  { value: "150+", label: "Memories" },
  { value: "Infinite", label: "Smiles" },
  { value: "3.6k", label: "Messages" }
];

export const STORY_CONFIG = {
  quote: '"Friendship is not about who you\'ve known the longest. It\'s about who walked into your life and said \'I\'m here for you\' and proved it."',
  paragraph1: "To Anchal, you are the sunshine on gloomy days, the laughter in quiet rooms, and the most reliable anchor I could ever ask for.",
  paragraph2: "As we complete this beautiful milestone of 1 year, I promise to always stand by you, cheer for you, and celebrate every victory of yours.",
  finalWish: "Here's to 365 days of magic, and an infinite lifetime of memories ahead! ❤️",
};

export const GALLERY_CONFIG = [
  {
    id: 1,
    localSrc: "/images/photo1.jpg", // Krish can upload "photo1.jpg" to "public/images/" folder to replace this!
    fallbackSrc: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
    title: "Our Met Day 🌟",
    caption: "June 27, 2025 • Where it all began. The simple hello that started a magical year.",
  },
  {
    id: 2,
    localSrc: "/images/photo2.jpg",
    fallbackSrc: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    title: "First Silly Selfie 📸",
    caption: "July 15, 2025 • Making funny faces and realizing we are both equally crazy.",
  },
  {
    id: 3,
    localSrc: "/images/photo3.jpg",
    fallbackSrc: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    title: "First Hangout ☕",
    caption: "August 12, 2025 • Spending hours talking about life, dreams, and coffee secrets.",
  },
  {
    id: 4,
    localSrc: "/images/photo4.jpg",
    fallbackSrc: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    title: "Birthday Surprises 🎂",
    caption: "November 04, 2025 • Balloons, cake, candles, and a smile that lit up the entire room.",
  },
  {
    id: 5,
    localSrc: "/images/photo5.jpg",
    fallbackSrc: "https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=800&q=80",
    title: "Scenic Road Trip 🚗",
    caption: "January 20, 2026 • Good songs, deep talks, and wind in our hair under open blue skies.",
  },
  {
    id: 6,
    localSrc: "/images/photo6.jpg",
    fallbackSrc: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
    title: "Laughing out Loud 😂",
    caption: "April 05, 2026 • That hilarious inside joke we will never stop bringing up.",
  },
  {
    id: 7,
    localSrc: "/images/photo7.jpg",
    fallbackSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    title: "A Beautiful Sunset 🌅",
    caption: "May 18, 2026 • Watching colors blend and knowing we have each other through anything.",
  },
  {
    id: 8,
    localSrc: "/images/photo8.jpg",
    fallbackSrc: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    title: "Celebrating One Year! 🎉",
    caption: "June 27, 2026 • 365 days of friendship, love, laughter, and unbreakable trust.",
  },
];

export const TIMELINE_CONFIG = [
  {
    id: 1,
    title: "The Day We Met 🌟",
    date: "June 27, 2025",
    description: "The magic moment when our paths crossed. A simple hello that changed everything and started a gorgeous bond.",
    iconName: "Star", // Can choose: Star, Camera, Coffee, Gift, Map, Laugh, Award, Heart
    color: "from-yellow-400 to-orange-500",
  },
  {
    id: 2,
    title: "First Selfie 📸",
    date: "August 30, 2025",
    description: "Capturing our very first smiling photo together! Clumsy angles, huge genuine smiles, and a memory we will cherish forever.",
    iconName: "Camera",
    color: "from-pink-500 to-rose-500",
  },
  {
    id: 3,
    title: "First Hangout ☕",
    date: "August 30, 2025",
    description: "Spending hours talking over warm coffee. Hours felt like minutes as we realized how much we have in common.",
    iconName: "Coffee",
    color: "from-amber-500 to-amber-700",
  },
  {
    id: 4,
    title: "Birthday Celebration 🎂",
    date: "August 01, 2025",
    description: "Surprises, balloons, and sweet cake. Making wishes together and realizing we are always there to celebrate each other.",
    iconName: "Gift",
    color: "from-purple-500 to-indigo-500",
  },
  {
    id: 5,
    title: "First Trip Together 🚗",
    date: "January 20, 2026",
    description: "A beautiful road trip under the warm sun. Good music, wind in our hair, endless singing, and looking at scenic horizons.",
    iconName: "Map",
    color: "from-sky-400 to-blue-600",
  },
  {
    id: 6,
    title: "Funniest Moment 😂",
    date: "April 05, 2026",
    description: "An inside joke that left us laughing until our stomachs hurt. Those silly, teary-eyed laughs are the heartbeat of our bond.",
    iconName: "Laugh",
    color: "from-green-400 to-emerald-600",
  },
  {
    id: 7,
    title: "Completing One Year 🎉",
    date: "June 27, 2026",
    description: "365 days of beautiful friendship. Proudly looking back at all the steps we took together and excited for a million more!",
    iconName: "Award",
    color: "from-pink-500 via-purple-500 to-sky-500",
  },
];

export const MEMORY_ITEMS_CONFIG = [
  {
    id: 1,
    emoji: "🌸",
    title: "First Coffee Date",
    date: "september 08, 2025",
    description: "We sat in the cozy corner cafe for hours. The espresso was hot, but the conversation was even warmer as we shared laughing glances.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    emoji: "📸",
    title: "Random Cozy Selfie",
    date: "September 08, 2025",
    description: "A completely candid snapshot on a chilly evening. No filters, no edits—just two authentic, wide-eyed smiles reflecting pure friendship.",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    emoji: "🎂",
    title: "Birthday Surprise",
    date: "December 05, 2025",
    description: "The late-night cake delivery, silly singing, and sparkling candles. Seeing your bright face filled with surprise made our day complete.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    emoji: "🎬",
    title: "Late Night Movie Night",
    date: "june 05, 2026",
    description: "Curled up under warm blankets, eating a mountain of popcorn, and laughing/crying over cheesy dialogue. A perfect cozy evening.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    emoji: "🚶",
    title: "Calming Evening Walk",
    date: "February 10, 2026",
    description: "Walking slowly down silent streets as the cool breeze blew. Sharing secrets and listening to our footsteps in the quiet twilight.",
    image: "https://images.unsplash.com/photo-1475503572774-15a45e5d60b9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    emoji: "🌅",
    title: "Beautiful Sunset",
    date: "December 29, 2025",
    description: "Sitting silently on the grass as the warm sun dipped below the blue skyline, painting clouds in soft pink, gold, and deep purple.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
  },
];
