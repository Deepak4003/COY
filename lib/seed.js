// Seed data: 32 mock profiles. `likesMe` is server-side only and is NEVER sent to clients.

const NAMES = [
  ["Aanya", 22], ["Rohan", 24], ["Meera", 21], ["Kabir", 25], ["Isha", 23], ["Arjun", 26],
  ["Diya", 22], ["Vihaan", 24], ["Anika", 27], ["Reyansh", 23], ["Saanvi", 21], ["Aarav", 25],
  ["Kiara", 24], ["Dev", 26], ["Tara", 22], ["Neil", 28], ["Riya", 23], ["Samar", 25],
  ["Zoya", 24], ["Ishaan", 22], ["Navya", 26], ["Kunal", 27], ["Pooja", 23], ["Yash", 24],
  ["Myra", 21], ["Veer", 25], ["Sana", 28], ["Aditya", 23], ["Ira", 22], ["Karan", 26],
  ["Leela", 24], ["Rahul", 27],
];

const PLACES = [
  "Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad", "Chennai", "Kolkata", "Jaipur",
  "IIT Bombay", "St. Stephen's College", "Christ University", "BITS Pilani", "Symbiosis Pune",
  "IISc Bengaluru", "Ashoka University", "NSIT Delhi",
];

const BIOS = [
  "Coffee first, decisions later.",
  "Weekend hiker, weekday overthinker.",
  "Will trade playlists for good food recs.",
  "Amateur chef, professional snacker.",
  "Looking for someone to explore hidden cafés with.",
  "Dog person. Sunsets over screens.",
  "Bookworm with a gym membership I occasionally use.",
  "Be kind, be curious, bring snacks.",
  "Always up for a spontaneous road trip.",
  "Film buff who has strong opinions about endings.",
  "Part-time musician, full-time dreamer.",
  "Trying every momo place in town. Join me?",
];

const INTERESTS = [
  "Travel", "Music", "Hiking", "Cooking", "Movies", "Photography", "Gaming", "Reading",
  "Yoga", "Fitness", "Coffee", "Art", "Dancing", "Football", "Cricket", "Podcasts",
  "Tech", "Poetry", "Foodie", "Dogs",
];

export function buildSeed() {
  const profiles = NAMES.map(([name, age], i) => {
    const interests = [0, 1, 2, 3].map((k) => INTERESTS[(i * 3 + k * 5) % INTERESTS.length]);
    return {
      id: `p${String(i + 1).padStart(2, "0")}`,
      name,
      age,
      photo: `/api/photo/p${String(i + 1).padStart(2, "0")}`,
      bio: BIOS[i % BIOS.length],
      place: PLACES[(i * 7) % PLACES.length],
      interests: [...new Set(interests)],
      // Server-only: ~12 of 32 profiles already liked the current user.
      likesMe: i % 8 < 3,
    };
  });
  return { profiles, swipes: {}, matches: [] };
}
