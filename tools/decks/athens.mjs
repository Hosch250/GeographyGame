// Athens destination deck (Grand Tour plan). City deck under Greece. Not balanced yet.
// Day trips leave from Syntagma, Piraeus or the airport; the KTEL coaches go to Sounion, Delphi and the Peloponnese.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'AthensDeck',
  title: 'Athens',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.6 (mean 1.22, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  acropolis: [
    ['ACR', 'The Acropolis and the Parthenon', 0.5, 1, 'am'],
    ['AMU', 'Acropolis Museum', 0.5, 2],
    ['ODE', 'Odeon of Herodes Atticus concert', 0.5, 1, 'pm'],
    ['ARE', 'Areopagus Hill', 0.5, 2],
    ['PHI', 'Philopappos Hill', 0.5, 2],
    ['DIO', 'Theatre of Dionysus', 0.5, 2],
  ],
  plakaAndAnafiotika: [
    ['PLA', 'Plaka tavernas', 0.5, 2, 'pm'],
    ['ANA', 'Anafiotika', 0.5, 2],
    ['TOW', 'Tower of the Winds', 0.5, 2],
    ['ROM', 'Roman Agora', 0.5, 2],
    ['HAD', 'Hadrian\'s Library', 0.5, 2],
    ['MET', 'Metropolitan Cathedral', 0.5, 2],
  ],
  monastirakiAndPsiri: [
    ['MON', 'Monastiraki flea market', 0.5, 2],
    ['AAG', 'Ancient Agora and the Temple of Hephaestus', 0.5, 2],
    ['PSI', 'Psiri nightlife', 0.5, 1, 'pm'],
    ['ROO', 'Rooftop bar facing the Acropolis', 0.5, 1, 'pm'],
    ['SOU', 'Souvlaki at Monastiraki', 0.5, 2],
    ['KER', 'Kerameikos', 0.5, 2],
  ],
  syntagmaAndTheCentre: [
    ['SYN', 'Syntagma Square', 0.5, 2],
    ['EVZ', 'Changing of the Evzones guard', 0.5, 2],
    ['NGA', 'National Garden', 0.5, 2],
    ['ZAP', 'Zappeion', 0.5, 2],
    ['OLY', 'Temple of Olympian Zeus', 0.5, 2],
    ['PAN', 'Panathenaic Stadium', 0.5, 2],
    ['ERM', 'Ermou Street shopping', 0.5, 2],
    ['KTL', 'Kifissos bus station', 0.5, 2],
    ['LRS', 'Larissa station', 0.5, 2],
  ],
  museums: [
    ['NAM', 'National Archaeological Museum', 0.5, 2],
    ['BEN', 'Benaki Museum', 0.5, 2],
    ['CYC', 'Museum of Cycladic Art', 0.5, 2],
    ['BYZ', 'Byzantine and Christian Museum', 0.5, 2],
  ],
  kolonakiAndLycabettus: [
    ['LYC', 'Mount Lycabettus at sunset', 0.5, 1, 'pm'],
    ['KOL', 'Kolonaki cafés', 0.5, 2],
    ['EXA', 'Exarchia street art', 0.5, 2],
    ['STR', 'Strefi Hill', 0.5, 1],
  ],
  marketsAndFood: [
    ['VAR', 'Varvakios central market', 0.5, 1, 'am'],
    ['COO', 'Greek cooking class', 0.5, 1],
    ['WIN', 'Greek wine tasting', 0.5, 1, 'pm'],
    ['CIN', 'Open-air cinema', 0.5, 1, 'pm'],
    ['KOU', 'Koukaki brunch', 0.5, 1],
  ],
  rivieraAndPiraeus: [
    ['PIR', 'Piraeus port', 0.5, 2],
    ['MIK', 'Mikrolimano seafood', 0.5, 1, 'pm'],
    ['GLY', 'Glyfada beach', 0.5, 2],
    ['VOU', 'Vouliagmeni Lake', 0.5, 2],
    ['SNF', 'Stavros Niarchos cultural centre', 0.5, 2],
    ['KAS', 'Kastella hill', 0.5, 2],
  ],
  dayTrips: [
    ['SNO', 'Cape Sounion\'s Temple of Poseidon', 0.5, 1, 'pm'],
    ['DEL', 'Delphi', 1, 2],
    ['MYC', 'Mycenae', 1, 2],
    ['NAF', 'Nafplio', 1, 2],
    ['EPI', 'Epidaurus', 1, 2],
    ['COR', 'Corinth Canal', 0.5, 2],
    ['HYD', 'Hydra', 1, 2],
    ['AEG', 'Aegina', 1, 2],
    ['POR', 'Poros', 1, 2],
    ['MAR', 'Marathon', 0.5, 1],
    ['MTO', 'Meteora', 1, 2],
    ['ATH', 'Athens Airport', 0.5, 2],
    ['OLM', 'Ancient Olympia', 1, 2],
    ['EVI', 'Evia\'s north coast', 1, 2],
    ['SPE', 'Spetses', 1, 2],
  ],
  peloponnese: [
    ['PLM', 'Palamidi fortress', 0.5, 1],
    ['OMS', 'Olympia archaeological museum', 0.5, 1],
  ],
  saronic: [
    ['AGP', 'Aegina pistachio stalls', 0.5, 1],
    ['PCL', 'Poros clock tower', 0.5, 1],
  ],
  central: [
    ['ARC', 'Arachova', 0.5, 1],
    ['KAL', 'Kalambaka', 0.5, 1],
    ['CHK', 'Chalkida bridge', 0.5, 1],
  ],
  phocis: [
    ['GLX', 'Galaxidi', 0.5, 1],
  ],
  spetses: [
    ['DPH', 'Dapia harbour, Spetses', 0.5, 1],
  ],
  thessaly: [
    ['KST', 'Kastraki village', 0.5, 1],
  ],
  evia: [
    ['EDS', 'Edipsos hot springs', 0.5, 1],
  ],
  corinthia: [
    ['ACO', 'Ancient Corinth', 0.5, 1],
  ],
  attica: [
    ['VLG', 'Lake Vouliagmeni', 0.5, 1],
    ['KSM', 'Kaisariani Monastery', 0.5, 1],
  ],
  transport: [
    ['$M1', 'Metro line 1', 0.5, 2],
    ['$M2', 'Metro line 2', 0.5, 2],
    ['$M3', 'Metro line 3', 0.5, 2],
    ['$WLK', 'The archaeological promenade', 0.5, 2],
    ['$TRM', 'Tram to the coast', 0.5, 2],
    ['$FUN', 'Lycabettus funicular', 0.5, 1],
    ['$CSB', 'Coastal bus to Sounion', 0.5, 1],
    ['$KTM', 'KTEL bus to Marathon', 0.5, 1],
    ['$SAR', 'Saronic ferry', 0.5, 2],
    ['$PRK', 'Suburban rail to Corinth', 0.5, 1],
    ['$DLB', 'Bus to Delphi', 0.5, 2],
    ['$PEL', 'Peloponnese coach', 0.5, 2],
    ['$TMT', 'Train north', 0.5, 2],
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
  // organised day tours pick up at Syntagma, in Plaka and by Hadrian's Arch
  // retune: transport lines and new links
  ['$M1', 'KER'], ['$M1', 'MON'], ['$M1', 'AAG'], ['$M1', 'OLY'], ['$M1', 'PIR'], ['$M1', 'MIK'], ['$M1', 'KAS'],
  ['$M2', 'acropolis'], ['$M2', 'syntagmaAndTheCentre'], ['$M2', 'KOU'], ['$M2', 'NAM'], ['$M2', 'VAR'], ['$M3', 'MON'], ['$M3', 'SYN'],
  ['$M3', 'museums'], ['$M3', 'KOL'], ['$M3', 'ATH'], ['$WLK', 'acropolis'], ['$WLK', 'plakaAndAnafiotika'], ['$WLK', 'monastirakiAndPsiri'], ['$TRM', 'SYN'],
  ['$TRM', 'SNF'], ['$TRM', 'GLY'], ['$TRM', 'VOU'], ['$FUN', 'KOL'], ['$FUN', 'LYC'], ['$FUN', 'STR'], ['$FUN', 'EXA'],
  ['$CSB', 'GLY'], ['$CSB', 'VOU'], ['$CSB', 'SNO'], ['$KTM', 'EXA'], ['$KTM', 'MAR'], ['$SAR', 'PIR'], ['$SAR', 'AEG'],
  ['$SAR', 'POR'], ['$SAR', 'HYD'], ['$SAR', 'SPE'], 
  ['$PRK', 'ATH'], ['$PRK', 'COR'], 
  // retune: transport lines and new links
  ['PLM', 'NAF'], ['PLM', 'EPI'], ['PLM', 'MYC'], ['OMS', 'OLM'], ['AGP', 'AEG'],
  ['PCL', 'POR'], ['PCL', 'HYD'], ['PCL', 'SPE'], ['$SAR', 'AGP'], ['$SAR', 'PCL'], ['ARC', 'DEL'], ['KAL', 'MTO'],
  ['CHK', 'EVI'], 
  // retune: transport lines and new links
  ['$DLB', 'KTL'], ['$DLB', 'ARC'], ['$DLB', 'DEL'], ['$PEL', 'KTL'], ['$PEL', 'COR'], ['$PEL', 'PLM'], ['$PEL', 'MYC'],
  ['$PEL', 'NAF'], ['$PEL', 'EPI'], ['$PEL', 'OMS'], ['$PEL', 'OLM'], ['$TMT', 'LRS'], ['$TMT', 'CHK'], ['$TMT', 'EVI'],
  ['$TMT', 'KAL'], ['$TMT', 'MTO'],
  // retune: transport lines and new links
  ['GLX', 'DEL'], ['$DLB', 'GLX'], ['DPH', 'SPE'], ['$SAR', 'DPH'], ['KST', 'MTO'], ['$TMT', 'KST'], ['EDS', 'EVI'],
  ['$TMT', 'EDS'],
  // retune: transport lines and new links
  ['ACO', 'COR'], ['ACO', 'MYC'], ['ACO', 'NAF'], ['$PEL', 'ACO'], ['VLG', 'VOU'], ['VLG', 'GLY'], ['KSM', 'SYN'],
  ['$CSB', 'VLG'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MTO', 'MYC'], ['MTO', 'NAF'], ['MTO', 'EPI'], ['MTO', 'COR'], ['MTO', 'OLM'], ['MTO', 'HYD'], ['MTO', 'POR'], ['MTO', 'AEG'],
  ['MTO', 'SPE'], ['EVI', 'MYC'], ['EVI', 'NAF'], ['EVI', 'EPI'], ['EVI', 'COR'], ['EVI', 'OLM'], ['EVI', 'HYD'], ['EVI', 'POR'],
  ['EVI', 'AEG'], ['EVI', 'SPE'], ['DEL', 'MYC'], ['DEL', 'NAF'], ['DEL', 'EPI'], ['DEL', 'COR'], ['DEL', 'OLM'], ['DEL', 'HYD'],
  ['DEL', 'POR'], ['DEL', 'AEG'], ['DEL', 'SPE'], ['OLM', 'SNO'], ['OLM', 'MAR'], ['OLM', 'HYD'], ['OLM', 'AEG'], ['OLM', 'POR'],
  ['OLM', 'SPE'], ['HYD', 'MYC'], ['HYD', 'NAF'], ['HYD', 'EPI'], ['HYD', 'COR'], ['HYD', 'MAR'], ['POR', 'MYC'], ['POR', 'NAF'],
  ['POR', 'EPI'], ['POR', 'COR'], ['POR', 'MAR'], ['AEG', 'MYC'], ['AEG', 'NAF'], ['AEG', 'EPI'], ['AEG', 'COR'], ['AEG', 'MAR'],
  ['SPE', 'MYC'], ['SPE', 'NAF'], ['SPE', 'EPI'], ['SPE', 'COR'], ['SPE', 'MAR'], ['SNO', 'MTO'], ['SNO', 'DEL'], ['SNO', 'MYC'],
  ['SNO', 'NAF'], ['SNO', 'EPI'], ['SNO', 'COR'], ['SNO', 'MAR'], ['PLM', 'OMS'], ['AGP', 'PCL'], ['ARC', 'KAL'], ['ARC', 'CHK'],
  ['KAL', 'CHK'], ['ATH', 'DEL'], ['ATH', 'MYC'], ['ATH', 'NAF'], ['ATH', 'EPI'], ['ATH', 'HYD'], ['ATH', 'AEG'], ['ATH', 'POR'],
  ['ATH', 'MTO'], ['ATH', 'OLM'], ['ATH', 'EVI'], ['ATH', 'SPE'], ['MAR', 'DEL'], ['MAR', 'MYC'], ['MAR', 'NAF'], ['MAR', 'EPI'],
  ['MAR', 'MTO'], ['MAR', 'EVI'], ['SNO', 'HYD'], ['SNO', 'AEG'], ['SNO', 'POR'], ['SNO', 'EVI'], ['SNO', 'SPE'], ['VLG', 'KSM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
