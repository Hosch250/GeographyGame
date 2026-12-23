// Milford Track trail deck (Grand Tour plan, design/deck-tiles/milford.md). Opens with a win on Queenstown.
// Lake Te Anau over Mackinnon Pass to Milford Sound in 4 days.
import { makeTrail } from './routelib.mjs';

export const meta = {
  className: 'MilfordTrackDeck',
  title: 'Milford Track',
  kind: 'trail',
  country: 'NZL',
  tileSet: 'MilfordTrack',
  region: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.71); a game averages 27 rounds and 31.6 tiles put back (0.0% of games stalled; 1,000 games, seed 11, 4 players, at most 2 copies)',
};

export const days = ['S W C', 'W C', 'W W C', 'W W C', 'W F'];

export const stages = [
  ['Te Anau', [
    ['TEA', 'Te Anau', 'start', 2],
    ['TDN', 'Te Anau Downs', 'start', 2],
    ['GLA', 'Glade Wharf', 'start', 2],
    ['GLW', 'Glowworm caves', 'walk', 2],
    ['BIR', 'Punanga Manu o Te Anau bird sanctuary', 'walk', 2],
  ]],
  ['The Clinton', [
    ['GLH', 'Glade House', 'camp', 2],
    ['SWI', 'Swing bridge over the Clinton', 'walk', 2],
    ['WET', 'Wetland walk', 'walk', 2],
    ['CLI', 'Clinton River', 'walk', 2],
    ['TRO', 'Trout in the clear pools', 'walk', 2],
    ['CLH', 'Clinton Hut', 'camp', 2],
  ]],
  ['Up the valley', [
    ['BEE', 'Beech forest', 'walk', 2],
    ['HIR', 'Hirere Falls', 'walk', 2],
    ['PRA', 'Prairie Lake', 'walk', 2],
    ['BUS', 'Bus Stop shelter', 'walk', 2],
    ['HID', 'Hidden Lake', 'walk', 2],
    ['POM', 'Pompolona Lodge', 'camp', 2],
    ['MIN', 'Mintaro Hut', 'camp', 2],
    ['WAT', 'Waterfalls after rain', 'walk', 2],
    ['BLV', 'Black Lake', 'walk', 2],
  ]],
  ['Mackinnon Pass', [
    ['ZIG', 'The zigzags', 'walk', 2],
    ['MAC', 'Mackinnon Memorial', 'walk', 2],
    ['MPA', 'Mackinnon Pass', 'walk', 2],
    ['PAS', 'Pass Hut', 'walk', 2],
    ['KEA', 'Keas at the pass', 'walk', 2],
    ['LAK', 'Lake Mintaro view', 'walk', 2],
    ['TAR', 'Tarns on the pass', 'walk', 2],
    ['ANE', 'Andersons Cascades', 'walk', 2],
  ]],
  ['Down the Arthur', [
    ['ROA', 'Roaring Burn', 'walk', 2],
    ['QUI', 'Quintin Lodge', 'camp', 2],
    ['SUT', 'Sutherland Falls', 'walk', 2],
    ['DUM', 'Dumpling Hut', 'camp', 2],
    ['ARA', 'Arthur River', 'walk', 2],
    ['MAK', 'Mackay Falls', 'walk', 2],
    ['BEL', 'Bell Rock', 'walk', 2],
    ['LAD', 'Lake Ada', 'walk', 2],
    ['GIA', 'Giant Gate Falls', 'walk', 2],
    ['SAN', 'Sandflies at Sandfly Point', 'walk', 2],
  ]],
  ['Milford Sound', [
    ['SFP', 'Sandfly Point', 'finish', 2],
    ['MIT', 'Mitre Peak Lodge', 'camp', 2],
    ['MSC', 'Milford Sound cruise', 'finish', 2],
    ['STI', 'Stirling Falls', 'walk', 2],
    ['SEA', 'Seals on Seal Rock', 'walk', 2],
    ['KAY', 'Kayaking the Sound', 'walk', 2],
    ['UND', 'Underwater Observatory', 'walk', 2],
  ]],
];

export const transport = [
  ['$BOA', 'Lake Te Anau boat', 2],
  ['$WAT', 'Water taxi from Sandfly Point', 2],
  ['$COA', 'Coach back to Te Anau', 2],
  ['$HEL', 'Helicopter over the flood', 2],
];

export const weather = [
  ['~RAI', 'Fiordland deluge', 3],   // any day
  ['~FLO', 'Track flooded', 3],   // Stage 3 or 5
  ['~SNO', 'Snow on Mackinnon Pass', 3],   // Stage 4
  ['~AVA', 'Avalanche risk', 3],   // Stage 4
];

export const links = [];

export const icons = {
  TEA: '🎒', TDN: '🎒', GLA: '🎒', GLW: '🥾', BIR: '🐾', GLH: '⛺', SWI: '🌉', WET: '🥾', CLI: '🏞️', TRO: '🥾',
  CLH: '🛖', BEE: '🌲', HIR: '💦', PRA: '💧', BUS: '🚌', HID: '💧', POM: '🛖', MIN: '🛖', WAT: '💦', BLV: '💧',
  ZIG: '🥾', MAC: '🗿', MPA: '🏔️', PAS: '🏔️', KEA: '🏔️', LAK: '💧', TAR: '🏔️', ANE: '💦', ROA: '🥾', QUI: '🛖',
  SUT: '💦', DUM: '🛖', ARA: '🏞️', MAK: '💦', BEL: '🥾', LAD: '💧', GIA: '💦', SAN: '🏜️', SFP: '🏁', MIT: '🏔️',
  MSC: '🏁', STI: '💦', SEA: '🥾', KAY: '⛴️', UND: '🥾', $BOA: '⛴️', $WAT: '🏜️', $COA: '🚌', $HEL: '🥾',
  '~RAI': '🌧️', '~FLO': '🌊', '~SNO': '🌨️', '~AVA': '⚠️',
};

// Copies balance.mjs settled on; they override the counts in the rows above.
export const copies = {
  '$BOA': 1, '$COA': 1, '$HEL': 1, '$WAT': 1, 'ANE': 1, 'KEA': 1, 'LAK': 1, 'MAC': 1, 'MPA': 1, 'PAS': 1,
  'TAR': 1, 'ZIG': 1, 'ARA': 1, 'BEL': 1, 'DUM': 1, 'GIA': 1, 'LAD': 1, 'MAK': 1, 'QUI': 1, 'ROA': 1,
  'SAN': 1, 'SUT': 1, 'BEE': 1, 'BLV': 1, 'BUS': 1, 'HID': 1, 'HIR': 1, 'MIN': 1, 'POM': 1, 'PRA': 1,
  'WAT': 1, 'CLH': 1, 'CLI': 1, 'GLH': 1, 'SWI': 1, 'TRO': 1, 'WET': 1, 'KAY': 1, 'MIT': 1, 'MSC': 2,
  'SEA': 1, 'SFP': 2, 'STI': 1, 'UND': 1, 'BIR': 1, 'GLA': 1, 'GLW': 1, 'TDN': 1, 'TEA': 1,
};

// Links balance.mjs cut to make the deck hard enough (routelib.loadRoute applies them).
export const cuts = [];

export const buildDeck = (counts) => makeTrail({ stages, transport, weather, links }, { ...copies, ...counts });
