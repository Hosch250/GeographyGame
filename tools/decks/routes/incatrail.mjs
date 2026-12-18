// Inca Trail trail deck (Grand Tour plan, design/deck-tiles/incatrail.md). Opens with a win on Cusco.
// The classic trail from Km 82, the Salkantay approach (over the pass, then down to Paucarcancha or on to Santa
// Teresa), the Lares trek to Ollantaytambo and the train, and the one-day trail from Km 104; all end at Machu Picchu.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'IncaTrailDeck',
  title: 'Inca Trail',
  kind: 'trail',
  country: 'PER',
  tileSet: 'IncaTrail',
  region: 1,
  summary: 'a game averages 29.6 rounds to a win (sd 16.2), with 1.5% past 150 rounds (1,000 games, seed 11, 4 players)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Trailheads', [
    ['KMP', 'Km 82 Piscacucho', 'start', 2, 'classic'],
    ['SOR', 'Soraypampa', 'start', 2, 'salk'],
    ['MOL', 'Mollepata', 'start', 2, 'salk'],
    ['LAR', 'Lares hot springs', 'start', 2, 'lares'],
    ['KMC', 'Km 104 Chachabamba', 'start', 2, 'short classic'],
  ]],
  ['The valley', [
    ['LLA', 'Llactapata', 'walk', 2, 'classic'],
    ['MIS', 'Miskay', 'walk', 2, 'classic'],
    ['PAT', 'Patallacta', 'walk', 2, 'classic'],
    ['CUS', 'Cusichaca valley', 'walk', 2, 'classic'],
    ['HUM', 'Humantay Lake', 'walk', 2, 'salk'],
    ['SAP', 'Salkantay Pass', 'walk', 2, 'salk'],
    ['HUA', 'Huacahuasi weavers', 'walk', 2, 'lares'],
    ['CHB', 'Chachabamba ruins', 'walk', 2, 'short classic'],
  ]],
  ['First camp', [
    ['WAY', 'Wayllabamba', 'camp', 2, 'classic'],
    ['PAU', 'Paucarcancha', 'camp', 2, 'classic salk'],
    ['HTS', 'Hatunchaca', 'camp', 2, 'classic'],
    ['CHL', 'Chaullay', 'camp', 2, 'salk teresa'],
    ['CUY', 'Cuncani', 'camp', 2, 'lares'],
  ]],
  ['The big pass', [
    ['LLU', 'Llulluchapampa', 'walk', 2, 'classic'],
    ['DWP', 'Dead Woman\'s Pass', 'walk', 2, 'classic'],
    ['CLF', 'Cloud forest climb', 'walk', 2, 'teresa'],
    ['INC', 'Inca staircase', 'walk', 2, 'classic'],
    ['COL', 'Collpapampa', 'walk', 2, 'teresa'],
    ['IPA', 'Ipsaycocha Pass', 'walk', 2, 'lares'],
  ]],
  ['Second camp', [
    ['PAC', 'Pacaymayo', 'camp', 2, 'classic'],
    ['RUK', 'Runkurakay camp', 'camp', 2, 'classic'],
    ['LLM', 'La Playa', 'camp', 2, 'teresa'],
    ['PAA', 'Patacancha', 'camp', 2, 'lares'],
  ]],
  ['The ruins', [
    ['RUN', 'Runkurakay', 'walk', 2, 'classic'],
    ['SAY', 'Sayacmarca', 'walk', 2, 'classic'],
    ['QUN', 'Qunchamarca', 'walk', 2, 'classic'],
    ['CHA', 'Chaquicocha', 'camp', 2, 'classic'],
    ['LLP', 'Llactapata viewpoint', 'walk', 2, 'teresa'],
    ['HID', 'Hidroeléctrica', 'walk', 2, 'teresa'],
    ['COF', 'Santa Teresa coffee farm', 'walk', 2, 'teresa'],
    ['HOT', 'Cocalmayo hot springs', 'walk', 2, 'teresa lares'],
    ['OLL', 'Ollantaytambo', 'camp', 2, 'lares'],
  ]],
  ['Cloud forest', [
    ['PHU', 'Phuyupatamarca', 'walk', 2, 'classic'],
    ['INT', 'Intipata terraces', 'walk', 2, 'classic short'],
    ['TUN', 'Inca tunnel', 'walk', 2, 'classic'],
    ['ORC', 'Orchid forest', 'walk', 2, 'classic short lares'],
    ['WIN', 'Wiñay Wayna', 'camp', 2, 'classic short'],
    ['AGU', 'Aguas Calientes', 'camp', 2, 'teresa lares'],
  ]],
  ['The Sun Gate', [
    ['SUN', 'Sun Gate (Inti Punku)', 'walk', 2, 'classic short'],
    ['INB', 'Inca Bridge', 'walk', 2, 'all'],
    ['HUP', 'Huayna Picchu', 'walk', 2, 'teresa lares'],
    ['MPM', 'Machu Picchu Mountain', 'walk', 2, 'teresa lares'],
  ]],
  ['Finish', [
    ['MAC', 'Machu Picchu', 'finish', 4, 'all'],
  ]],
];

export const transport = [
  ['$POR', 'Porter', 2, 'classic salk'],
  ['$MUL', 'Mule train', 2, 'salk lares'],
  ['$TRN', 'PeruRail to Km 82', 2, 'classic short lares'],
  ['$BUS', 'Consettur bus up to the ruins', 2, 'teresa lares'],
];

export const weather = [
  ['~STO', 'Storm on the pass', 2],
  ['~RAI', 'Rain in the valley', 1],
  ['~FOG', 'Cloud forest fog', 4],
];

export const links = [
  // the one-day trail climbs from Chachabamba to Wiñay Wayna
  ['CHB', 'WIN'], ['CHB', 'ORC'],
];

export const icons = {
  KMP: '🎒', SOR: '🏕️', MOL: '🎒', LAR: '♨️', KMC: '🎒', LLA: '🏚️', MIS: '🌾', PAT: '🧱', CUS: '🏞️', HUM: '💧',
  SAP: '🏔️', HUA: '🧶', CHB: '🏛️', WAY: '⛺', PAU: '⛺', HTS: '⛺', CHL: '⛺', CUY: '⛺', LLU: '⛰️', DWP: '🥶',
  CLF: '🌳', INC: '🪜', COL: '🏞️', IPA: '🏔️', PAC: '⛺', RUK: '⛺', LLM: '⛺', PAA: '⛺', RUN: '🗿', SAY: '🏯',
  QUN: '🧱', CHA: '⛺', LLP: '🔭', HID: '🚂', COF: '☕', HOT: '♨️', OLL: '🏘️', PHU: '☁️', INT: '🌿', TUN: '🕳️',
  ORC: '🌸', WIN: '⛺', AGU: '🏘️', SUN: '🌄', INB: '🌉', HUP: '⛰️', MPM: '⛰️', MAC: '🏛️',
  $POR: '🎒', $MUL: '🫏', $TRN: '🚂', $BUS: '🚌', '~STO': '⛈️', '~RAI': '🌧️', '~FOG': '🌫️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {};

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
