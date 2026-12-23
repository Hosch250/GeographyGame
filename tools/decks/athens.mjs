// Athens destination deck (Grand Tour plan). City deck under Greece. Not balanced yet.
// Day trips leave from Syntagma, Piraeus or the airport; the KTEL coaches go to Sounion, Delphi and the Peloponnese.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AthensDeck',
  title: 'Athens',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.73, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  acropolis: [
    ['ACR', 'The Acropolis and the Parthenon', 0.5, 2, 'am'],
    ['AMU', 'Acropolis Museum', 0.5, 2],
    ['ODE', 'Odeon of Herodes Atticus concert', 0.5, 2, 'pm'],
    ['ARE', 'Areopagus Hill', 0.5, 2],
    ['PHI', 'Philopappos Hill', 0.5, 2],
    ['DIO', 'Theatre of Dionysus', 0.5, 2],
  ],
  plakaAndAnafiotika: [
    ['PLA', 'Plaka tavernas', 0.5, 2, 'pm'],
    ['ANA', 'Anafiotika', 0.5, 2],
    ['TOW', 'Tower of the Winds', 0.5, 2],
    ['ROM', 'Roman Agora', 0.5, 1],
    ['HAD', 'Hadrian\'s Library', 0.5, 2],
    ['MET', 'Metropolitan Cathedral', 0.5, 2],
  ],
  monastirakiAndPsiri: [
    ['MON', 'Monastiraki flea market', 0.5, 3],
    ['AAG', 'Ancient Agora and the Temple of Hephaestus', 0.5, 3],
    ['PSI', 'Psiri nightlife', 0.5, 2, 'pm'],
    ['ROO', 'Rooftop bar facing the Acropolis', 0.5, 2, 'pm'],
    ['SOU', 'Souvlaki at Monastiraki', 0.5, 2],
    ['KER', 'Kerameikos', 0.5, 3],
  ],
  syntagmaAndTheCentre: [
    ['SYN', 'Syntagma Square', 0.5, 1],
    ['EVZ', 'Changing of the Evzones guard', 0.5, 3],
    ['NGA', 'National Garden', 0.5, 2],
    ['ZAP', 'Zappeion', 0.5, 2],
    ['OLY', 'Temple of Olympian Zeus', 0.5, 3],
    ['PAN', 'Panathenaic Stadium', 0.5, 1],
    ['ERM', 'Ermou Street shopping', 0.5, 3],
  ],
  museums: [
    ['NAM', 'National Archaeological Museum', 0.5, 2],
    ['BEN', 'Benaki Museum', 0.5, 2],
    ['CYC', 'Museum of Cycladic Art', 0.5, 2],
    ['BYZ', 'Byzantine and Christian Museum', 0.5, 2],
  ],
  kolonakiAndLycabettus: [
    ['LYC', 'Mount Lycabettus at sunset', 0.5, 4, 'pm'],
    ['KOL', 'Kolonaki cafés', 0.5, 2],
    ['EXA', 'Exarchia street art', 0.5, 2],
  ],
  marketsAndFood: [
    ['VAR', 'Varvakios central market', 0.5, 4, 'am'],
    ['COO', 'Greek cooking class', 0.5, 2],
    ['WIN', 'Greek wine tasting', 0.5, 3, 'pm'],
    ['CIN', 'Open-air cinema', 0.5, 2, 'pm'],
  ],
  rivieraAndPiraeus: [
    ['PIR', 'Piraeus port', 0.5, 3],
    ['MIK', 'Mikrolimano seafood', 0.5, 2, 'pm'],
    ['GLY', 'Glyfada beach', 0.5, 2],
    ['VOU', 'Vouliagmeni Lake', 0.5, 1],
    ['SNF', 'Stavros Niarchos cultural centre', 0.5, 2],
  ],
  dayTrips: [
    ['SNO', 'Cape Sounion\'s Temple of Poseidon', 0.5, 3, 'pm'],
    ['DEL', 'Delphi', 1, 3],
    ['MYC', 'Mycenae', 1, 3],
    ['NAF', 'Nafplio', 1, 3],
    ['EPI', 'Epidaurus', 1, 3],
    ['COR', 'Corinth Canal', 0.5, 1],
    ['HYD', 'Hydra', 1, 3],
    ['AEG', 'Aegina', 1, 2],
    ['POR', 'Poros', 1, 3],
    ['MAR', 'Marathon', 0.5, 3],
    ['MTO', 'Meteora', 1, 3],
    ['ATH', 'Athens Airport', 0.5, 2],
  ],
  transport: [
    ['$MTR', 'Metro', 0.5, 3],
    ['$TRM', 'Coastal tram', 0.5, 2],
    ['$FER', 'Ferry from Piraeus', 0.5, 2],
    ['$FLY', 'Flying Dolphin hydrofoil', 0.5, 2],
    ['$KTL', 'KTEL coach', 0.5, 2],
    ['$TOU', 'Day-tour coach from Syntagma', 0.5, 3],
  ],
};

export const links = [
  // around the Acropolis
  ['ACR', 'ARE'], ['ACR', 'AMU'], ['ACR', 'PLA'], ['AMU', 'DIO'], ['AMU', 'OLY'], ['ODE', 'PHI'], ['ARE', 'AAG'],
  ['PHI', 'KER'],
  // Plaka and Monastiraki
  ['ROM', 'AAG'], ['HAD', 'MON'], ['MET', 'ERM'], ['PLA', 'SYN'], ['MON', 'ERM'], ['MON', 'KER'], ['PSI', 'ROO'],
  ['SOU', 'MON'],
  // the centre
  ['SYN', 'ERM'], ['SYN', 'BEN'], ['NGA', 'OLY'], ['ZAP', 'OLY'], ['PAN', 'NGA'], ['NAM', 'EXA'], ['BEN', 'KOL'],
  ['CYC', 'KOL'], ['BYZ', 'KOL'], ['LYC', 'KOL'],
  // markets, food and the riviera
  ['VAR', 'PSI'], ['VAR', 'SYN'], ['COO', 'PLA'], ['WIN', 'PSI'], ['CIN', 'PLA'], ['PIR', 'MIK'], ['MIK', 'GLY'],
  ['GLY', 'VOU'], ['SNF', 'PIR'], ['SNF', 'OLY'],
  // day trips
  ['SNO', 'VOU'], ['ATH', 'SYN'], ['ATH', 'MAR'], ['COR', 'PIR'], ['COR', 'MYC'], ['MYC', 'NAF'], ['NAF', 'EPI'],
  ['HYD', 'PIR'], ['AEG', 'PIR'], ['POR', 'AEG'], ['POR', 'HYD'], ['DEL', 'MTO'],
  // transport
  ['$MTR', 'SYN'], ['$MTR', 'MON'], ['$MTR', 'ACR'], ['$MTR', 'PIR'], ['$MTR', 'ATH'], ['$MTR', 'NAM'],
  ['$MTR', 'KER'], ['$TRM', 'SYN'], ['$TRM', 'GLY'], ['$TRM', 'SNF'], ['$TRM', 'VOU'], ['$FER', 'PIR'],
  ['$FER', 'AEG'], ['$FER', 'POR'], ['$FER', 'HYD'], ['$FLY', 'PIR'], ['$FLY', 'AEG'], ['$FLY', 'HYD'],
  ['$FLY', 'POR'], ['$KTL', 'SYN'], ['$KTL', 'SNO'], ['$KTL', 'DEL'], ['$KTL', 'NAF'], ['$KTL', 'MTO'],
  ['$KTL', 'MAR'],
  // organised day tours pick up at Syntagma, in Plaka and by Hadrian's Arch
  ['$TOU', 'SYN'], ['$TOU', 'PLA'], ['$TOU', 'OLY'], ['$TOU', 'DEL'], ['$TOU', 'MYC'], ['$TOU', 'NAF'], ['$TOU', 'EPI'],
  ['$TOU', 'COR'], ['$TOU', 'SNO'], ['$TOU', 'MTO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
