/**
 * Every achievement as players see it. The server works out which are earned
 * (GeographyGame.Games/Achievements/AchievementBook.cs) and sends ids; these must match its ids.
 */

export type CategoryId = "travel" | "turf" | "trails" | "skill" | "trip" | "geo" | "past" | "social" | "hidden";

export const CATEGORIES: { id: CategoryId; name: string; color: string }[] = [
  { id: "travel", name: "Passport", color: "#4f7fd1" },
  { id: "turf", name: "Home turf", color: "#b8860b" },
  { id: "trails", name: "Trails", color: "#2f9e72" },
  { id: "skill", name: "Winning well", color: "#d65a5a" },
  { id: "trip", name: "Trips", color: "#8a6bd1" },
  { id: "geo", name: "Geography", color: "#34c18a" },
  { id: "past", name: "The past", color: "#a0703c" },
  { id: "social", name: "Playing together", color: "#e8823a" },
  { id: "hidden", name: "Secret", color: "#6b7a90" },
];

export type AchievementDef = {
  id: string;
  cat: CategoryId;
  icon: string;
  name: string;
  /** One line for the grid. */
  short: string;
  /** The full rule, for the details. */
  how: string;
  /** Hidden until earned. */
  secret?: boolean;
  /** Trip achievements have square badges, like trip stamps. */
  sq?: boolean;
  /** Home turf tiers: games in a row on one deck. Earned once for each deck. */
  need?: number;
  /** Earned once for each deck, like a tier, but in one game. */
  perDeck?: boolean;
};

const TIER_RULE = (need: number) =>
  `Finish ${need} Grand Tour games in a row on the same deck, won or lost. Earned once for each deck. Finishing a game on another deck starts the count again; games you left neither count nor break it.`;

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "first", cat: "travel", icon: "🛂", name: "First stamp", short: "Finish a game", how: "Finish any Grand Tour game, win or lose." },
  { id: "globe", cat: "travel", icon: "🌍", name: "Globetrotter", short: "Win a chain on every continent", how: "Win a border chain on each of the 6 continents." },
  { id: "flyer", cat: "travel", icon: "✈️", name: "Frequent flyer", short: "Finish 10 trips", how: "Finish 10 trip games, win or lose." },
  { id: "jet", cat: "travel", icon: "🧳", name: "Jet-setter", short: "Finish a trip in every deck", how: "Finish a trip in each of the destination decks." },
  { id: "city", cat: "travel", icon: "🏙️", name: "City break", short: "Win a city trip", how: "Win a trip in a city deck, such as Tokyo or Rome." },
  { id: "country", cat: "travel", icon: "🗺️", name: "Country road", short: "Win a country trip", how: "Win a trip in a country deck, such as Peru or Iceland." },
  { id: "full", cat: "travel", icon: "📕", name: "Full passport", short: "Collect every stamp", how: "Finish a game in every deck: all 6 border chains and every trip." },

  { id: "local", cat: "turf", icon: "🏡", name: "Local", need: 3, short: "3 games in a row on one deck", how: TIER_RULE(3) },
  { id: "resident", cat: "turf", icon: "🗝️", name: "Resident", need: 5, short: "5 games in a row on one deck", how: TIER_RULE(5) },
  { id: "native", cat: "turf", icon: "🏛️", name: "Native", need: 10, short: "10 games in a row on one deck", how: TIER_RULE(10) },
  {
    id: "citizen",
    cat: "turf",
    icon: "🌐",
    name: "Citizen of the world",
    short: "Local on 10 decks",
    how: "Become a Local (3 games in a row) on 10 different decks. Jet-setter is for trying every trip; this is for settling in on many decks.",
  },

  {
    id: "triple",
    cat: "trails",
    icon: "👑",
    name: "Triple Crown",
    short: "Win all three long US trails",
    how: "Win a game on the Appalachian Trail, the Pacific Crest Trail and the Continental Divide Trail. Each is its own trail deck in the Grand Tour, opened from New York, Los Angeles and the USA.",
  },

  { id: "clean", cat: "skill", icon: "🧼", name: "Clean sweep", short: "Win without taking a discard", how: "Win a game in which you never took a tile from a discard pile." },
  { id: "scav", cat: "skill", icon: "🦝", name: "Scavenger", short: "Win with 5 tiles from the discards", how: "Win a game in which you took at least 5 tiles from discard piles." },
  {
    id: "express",
    cat: "skill",
    icon: "⚡",
    name: "Express route",
    short: "Win fast once your route is full",
    how: "Win within 8 of your turns after your route filled up (12 for a trip). The turns spent filling your route don't count: the deal decides those.",
  },
  {
    id: "comeback",
    cat: "skill",
    icon: "🔄",
    name: "Comeback",
    short: "Win from 3 links behind",
    how: "Win after trailing the leader by at least a third of a full route: 3 links in a border chain, 4 or 5 in a trip. Checked after each of your turns once every route is full.",
  },
  { id: "photo", cat: "skill", icon: "📸", name: "Photo finish", short: "Win when a rival was 1 link away", how: "Win while another player needed just one more link." },
  { id: "house", cat: "skill", icon: "🏠", name: "Full house", short: "Win a game with 4 people", how: "Win a game with 4 people in it. Bots don't count." },
  { id: "roll", cat: "skill", icon: "🔥", name: "On a roll", short: "Win 3 games in a row", how: "Win 3 finished games in a row. Games you left don't break the run." },

  { id: "early", cat: "trip", icon: "🌅", name: "Early bird", sq: true, short: "Win with 2 morning-only places", how: "Win a trip with at least 2 places that fit only a morning, like a dawn market or a sunrise hike." },
  { id: "owl", cat: "trip", icon: "🦉", name: "Night owl", sq: true, short: "Win with 2 evening-only places", how: "Win a trip with at least 2 places that fit only an afternoon or evening, like a night market or a show." },
  { id: "dawn", cat: "trip", icon: "🌗", name: "Dawn to dusk", sq: true, short: "A sunrise and a sunset on one day", how: "Win a trip with a morning-only place and an evening-only place on the same day." },
  { id: "tmpl", cat: "trip", icon: "🗓️", name: "Template master", sq: true, short: "Win with templates A, B and C", how: "Win a trip with each of the three itinerary templates." },

  { id: "island", cat: "geo", icon: "⛴️", name: "Island hopper", short: "Win using 3 sea or transport links", how: "Win a border chain whose route uses at least 3 sea or transport links." },
  { id: "big", cat: "geo", icon: "🧭", name: "Crossroads", short: "Route through a country with 8+ borders", how: "Win a border chain with a country of 8 or more land borders in it, such as Germany or Brazil." },
  { id: "land", cat: "geo", icon: "⛰️", name: "Landlocked", short: "Win without touching the sea", how: "Win a border chain in which every country is landlocked." },
  {
    id: "offbeat",
    cat: "geo",
    icon: "🛤️",
    name: "Off the beaten track",
    perDeck: true,
    short: "Win through a lone, little-linked place",
    how: "Win a game, border chain or trip, with a place on your route that has only one copy in the deck and 3 or fewer links. Transport links don't count as places. Earned once for each deck.",
  },

  {
    id: "thenandnow",
    cat: "past",
    icon: "🕰️",
    name: "Then and now",
    short: "Win a place then and now",
    how: "Win a history deck and the deck of today's Grand Tour for the same place, in either order: Edo and Tokyo, Londinium and London, or Tenochtitlan and Mexico City.",
  },
  {
    id: "timetraveller",
    cat: "past",
    icon: "⏳",
    name: "Time traveller",
    short: "Win a history deck in every era",
    how: "Win a history deck in each of the timeline's 6 eras, from before 500 BC to 1750–1950.",
  },
  {
    id: "whereexactly",
    cat: "past",
    icon: "❓",
    name: "Where exactly?",
    short: "Win with 3 places no one can pin down",
    how: "Win with at least 3 places on your route whose location historians still debate, such as Hannibal's pass over the Alps or the mountain where Xenophon's Greeks first saw the sea.",
  },

  { id: "host", cat: "social", icon: "🎟️", name: "Host", short: "Host 5 games that finish", how: "Start 5 Grand Tour games with at least one other person that are played to the end. Games with only bots don't count." },
  { id: "regular", cat: "social", icon: "📅", name: "Regular", short: "Play on 7 different days", how: "Finish games on 7 different days." },
  { id: "rival", cat: "social", icon: "🤝", name: "Rival", short: "Finish 5 games with the same player", how: "Finish 5 games against the same signed-up player. Guests and bots don't count: a guest's id is never shown." },

  { id: "bridge", cat: "hidden", icon: "🌉", name: "Bridge to nowhere", secret: true, short: "Discard the tile that would have won", how: "Discard the one tile that would have completed your route." },
  { id: "snowedin", cat: "hidden", icon: "❄️", name: "Snowed in", secret: true, short: "Win through the weather", how: "Win a trail or journey in which a weather tile locked a day." },
  { id: "vatican", cat: "hidden", icon: "⛪", name: "Small world", secret: true, short: "Win through San Marino or Vatican City", how: "Win a border chain with San Marino or Vatican City in it." },
];

export const ACHIEVEMENT_BY_ID: Record<string, AchievementDef> = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));

export const TIERS = ACHIEVEMENTS.filter((a) => a.need);

export const categoryOf = (a: AchievementDef) => CATEGORIES.find((c) => c.id === a.cat)!;

/** The Triple Crown's trails, by Grand Tour id, as AchievementBook.TripleCrown. */
export const TRIPLE_CROWN = [
  { id: "appalachian", icon: "🌲", name: "Appalachian Trail" },
  { id: "pct", icon: "🌵", name: "Pacific Crest Trail" },
  { id: "cdt", icon: "⛰️", name: "Continental Divide Trail" },
];
