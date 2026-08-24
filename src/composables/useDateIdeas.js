import { ref, watch } from "vue";

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const TIERS = ["S", "A", "B", "C", "D"];

const STORAGE_KEY = "adr:date-ideas";

const PRESET_IDEAS = [
  {
    id: "preset-picnic",
    name: "Picnic in the park",
    days: ["Sat", "Sun"],
    tier: null,
    isPreset: true,
  },
  {
    id: "record-idea",
    name: "Go to Spun Out and Other record Shops and try to by each other a record",
    days: ["Sat", "Sun"],
    tier: null,
    isPreset: true,
  },
  {
    id: "pub",
    name: "Just go pub innit, doesnt matter which one",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    tier: null,
    isPreset: true,
  },
  {
    id: "independant-stores",
    name: "Shop around local independant stores (Vintage Guruuuuuu)",
    days: ["Sat", "Sun"],
    tier: null,
    isPreset: true,
  },
  {
    id: "avery-novel-info-dump",
    name: "Avery brings anything she has around personal projects and info dumps about it",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    tier: null,
    isPreset: true,
  },
  {
    id: "in-person-stardew",
    name: "Playing Stardew Valley in person, on the sofa :)",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    tier: null,
    isPreset: true,
  },
  {
    id: "pikuniku",
    name: "Avery plays pikuniku and finds out how goated it is",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    tier: null,
    isPreset: true,
  },
  {
    id: "mygame",
    name: "Play test perfect outcast",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    tier: null,
    isPreset: true,
  },
];

function loadIdeas() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return PRESET_IDEAS.map((idea) => ({ ...idea }));
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return PRESET_IDEAS.map((idea) => ({ ...idea }));
    }
    return parsed;
  } catch {
    return PRESET_IDEAS.map((idea) => ({ ...idea }));
  }
}

const ideas = ref(loadIdeas());

watch(
  ideas,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  },
  { deep: true },
);

function addIdea({ name, days }) {
  const trimmed = name.trim();
  if (!trimmed) return;
  ideas.value.push({
    id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: trimmed,
    days: [...days],
    tier: null,
    isPreset: false,
  });
}

function removeIdea(id) {
  const idx = ideas.value.findIndex((i) => i.id === id);
  if (idx !== -1) ideas.value.splice(idx, 1);
}

function setTier(id, tier) {
  const idea = ideas.value.find((i) => i.id === id);
  if (idea) idea.tier = tier;
}

function daysLabel(days) {
  if (!days || days.length === 0) return "No days set";
  if (days.length === 7) return "Any day";
  const isWeekday = DAYS.slice(0, 5);
  const isWeekend = DAYS.slice(5);
  if (days.length === 5 && isWeekday.every((d) => days.includes(d)))
    return "Weekdays";
  if (days.length === 2 && isWeekend.every((d) => days.includes(d)))
    return "Weekends";
  return [...days].sort((a, b) => DAYS.indexOf(a) - DAYS.indexOf(b)).join(", ");
}

export function useDateIdeas() {
  return { ideas, addIdea, removeIdea, setTier, daysLabel };
}
