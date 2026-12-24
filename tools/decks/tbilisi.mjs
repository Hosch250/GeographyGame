// Tbilisi destination deck (Grand Tour plan). City deck under Georgia. Not balanced yet.
// Day trips leave from Didube station for the Military Highway and Mtskheta, Ortachala for Kakheti, Tbilisi Central for the trains west, or Tbilisi Airport (TBS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TbilisiDeck',
  title: 'Tbilisi',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.94, 0.3% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  oldTown: [
    ['ABA', 'Abanotubani sulphur baths', 0.5, 2],
    ['WAT', 'Leghvtakhevi waterfall', 0.5, 2],
    ['NAR', 'Narikala Fortress', 0.5, 2, 'pm'],
    ['MOT', 'Mother of Georgia statue', 0.5, 2],
    ['BOT', 'National Botanical Garden', 0.5, 2],
    ['SIO', 'Sioni Cathedral', 0.5, 2],
    ['ANC', 'Anchiskhati Basilica', 0.5, 2],
    ['CLO', 'Gabriadze clock tower', 0.5, 2],
    ['PUP', 'Gabriadze puppet theatre', 0.5, 2, 'pm'],
    ['SHA', 'Shardeni Street', 0.5, 2, 'pm'],
    ['MET', 'Metekhi Church', 0.5, 2],
    ['PEA', 'Bridge of Peace', 0.5, 1, 'pm'],
    ['RIK', 'Rike Park', 0.5, 2],
    ['BET', 'Betlemi stairs', 0.5, 2],
    ['JUM', 'Jumah Mosque', 0.5, 2],
    ['SYN', 'Great Synagogue', 0.5, 2],
  ],
  rustaveliAndSololaki: [
    ['RUS', 'Rustaveli Avenue', 0.5, 2],
    ['NAT', 'Georgian National Museum', 0.5, 2],
    ['OPE', 'Opera and Ballet Theatre', 0.5, 1, 'pm'],
    ['PAR', 'Parliament', 0.5, 2],
    ['SOL', 'Sololaki house entrances', 0.5, 2],
    ['ART', 'Art Museum of Georgia', 0.5, 2],
    ['WRH', 'Writers\' House of Georgia', 0.5, 2],
    ['KAS', 'Kashveti Church', 0.5, 2],
    ['TCS', 'Tbilisi Central Station', 0.5, 2],
  ],
  acrossTheRiver: [
    ['FAB', 'Fabrika', 0.5, 2, 'pm'],
    ['MAR', 'Marjanishvili', 0.5, 2],
    ['DRY', 'Dry Bridge flea market', 0.5, 2],
    ['SAM', 'Holy Trinity Cathedral (Sameba)', 0.5, 2],
    ['CHR', 'Chronicles of Georgia', 0.5, 2],
    ['MTA', 'Mtatsminda Park', 0.5, 2, 'pm'],
    ['TUR', 'Turtle Lake', 0.5, 2],
    ['ETH', 'Open-air ethnographic museum', 0.5, 2],
    ['DEZ', 'Dezerter Bazaar', 0.5, 2, 'am'],
    ['BAS', 'Bassiani techno', 0.5, 2, 'pm'],
    ['WF1', 'Wine Factory No. 1', 0.5, 2],
    ['VAK', 'Vake Park', 0.5, 2],
    ['LIS', 'Lisi Lake', 0.5, 2],
    ['AGM', 'Aghmashenebeli Avenue', 0.5, 2],
  ],
  foodAndWine: [
    ['KHA', 'Khachapuri', 0.5, 2],
    ['KHI', 'Khinkali', 0.5, 2],
    ['SUP', 'Supra feast', 0.5, 1, 'pm'],
    ['WIN', 'Natural wine bar', 0.5, 1, 'pm'],
    ['CHA', 'Chacha tasting', 0.5, 1, 'pm'],
    ['CHU', 'Churchkhela', 0.5, 2],
    ['POL', 'Polyphonic singing', 0.5, 1, 'pm'],
    ['PKH', 'Pkhali', 0.5, 2],
    ['LOB', 'Lobio', 0.5, 2],
  ],
  dayTrips: [
    ['MTS', 'Mtskheta\'s Jvari Monastery', 0.5, 1],
    ['SVE', 'Svetitskhoveli Cathedral', 0.5, 1],
    ['KAZ', 'Kazbegi and Gergeti Trinity Church', 1, 1],
    ['ANA', 'Ananuri fortress', 0.5, 2],
    ['GUD', 'Gudauri paragliding', 1, 1],
    ['SIG', 'Sighnaghi', 1, 1],
    ['KAK', 'Kakheti wineries', 1, 1],
    ['DAV', 'David Gareja', 1, 1],
    ['UPL', 'Uplistsikhe cave town', 1, 1],
    ['GOR', 'Gori', 0.5, 2],
    ['BOR', 'Borjomi', 1, 2],
    ['VAR', 'Vardzia cave monastery', 1, 2],
    ['KUT', 'Kutaisi and Prometheus Cave', 1, 2],
    ['MES', 'Mestia, Svaneti', 1, 1],
    ['BAT', 'Batumi', 1, 1],
    ['TBS', 'Tbilisi Airport', 0.5, 2],
  ],
  imereti: [
    ['KBC', 'Bagrati Cathedral, Kutaisi', 0.5, 1],
  ],
  adjara: [
    ['BBL', 'Batumi Boulevard', 0.5, 1],
  ],
  svaneti: [
    ['MTW', 'Mestia\'s Svan towers', 0.5, 1],
  ],
  kakheti: [
    ['TLV', 'Telavi market', 0.5, 1],
  ],
  samtskhe: [
    ['BMP', 'Borjomi mineral water park', 0.5, 1],
    ['RAB', 'Rabati Castle, Akhaltsikhe', 0.5, 1],
  ],
  kazbegi: [
    ['STV', 'Stepantsminda village', 0.5, 1],
  ],
  transport: [
    ['$CAB', 'Narikala cable car', 0.5, 1],
    ['$FUN', 'Mtatsminda funicular', 0.5, 1],
    ['$M1', 'Metro line 1', 0.5, 2],
    ['$B37', 'Bus 37 to the airport', 0.5, 2],
    ['$MTS', 'Marshrutka to Mtskheta', 0.5, 1],
    ['$KAZ', 'Marshrutka up the Military Road', 0.5, 1],
    ['$SIG', 'Marshrutka to Kakheti', 0.5, 1],
    ['$DAV', 'Gareji shuttle', 0.5, 1],
    ['$BOR', 'Marshrutka to Borjomi', 0.5, 1],
    ['$TRN', 'Train west', 0.5, 2],
    ['$MES', 'Marshrutka to Mestia', 0.5, 1],
  ],
};

export const links = [
  // the Old Town
  ['ABA', 'WAT'], ['WAT', 'BOT'], ['ABA', 'NAR'], ['NAR', 'MOT'], ['MOT', 'BOT'], ['ABA', 'MET'], ['MET', 'RIK'],
  ['RIK', 'PEA'], ['PEA', 'SHA'], ['SHA', 'SIO'], ['SIO', 'ANC'], ['ANC', 'CLO'], ['CLO', 'PUP'], ['BET', 'SIO'],
  ['BET', 'NAR'],
  // Rustaveli and Sololaki
  ['ANC', 'RUS'], ['RUS', 'NAT'], ['NAT', 'PAR'], ['PAR', 'OPE'], ['RUS', 'ART'], ['SOL', 'BET'], ['SOL', 'RUS'],
  // across the river
  ['RIK', 'SAM'], ['SAM', 'MET'], ['PEA', 'DRY'], ['DRY', 'RUS'], ['MAR', 'FAB'], ['FAB', 'DEZ'], ['DEZ', 'MAR'],
  ['MTA', 'SOL'], ['MTA', 'TUR'], ['TUR', 'ETH'], ['TUR', 'CHR'], ['BAS', 'DEZ'],
  // food and wine
  ['KHA', 'SHA'], ['KHI', 'ABA'], ['SUP', 'FAB'], ['WIN', 'SOL'], ['CHA', 'SHA'], ['CHU', 'DEZ'], ['POL', 'SIO'],
  // day trips
  ['DEZ', 'MTS'], ['MTS', 'SVE'], ['MTS', 'ANA'], ['ANA', 'GUD'], ['GUD', 'KAZ'], ['TBS', 'SIG'], ['SIG', 'KAK'],
  ['SIG', 'DAV'], ['MTS', 'GOR'], ['GOR', 'UPL'], ['GOR', 'BOR'], ['BOR', 'VAR'], ['BOR', 'KUT'], ['KUT', 'MES'],
  ['KUT', 'BAT'],
  // transport
  ['$CAB', 'RIK'], ['$CAB', 'NAR'], ['$FUN', 'SOL'], ['$FUN', 'MTA'], 
  // retune: transport lines and new links
  ['$M1', 'rustaveliAndSololaki'], ['$M1', 'acrossTheRiver'], ['$B37', 'TBS'], ['$B37', 'rustaveliAndSololaki'], ['$MTS', 'DEZ'], ['$MTS', 'MTS'], ['$MTS', 'SVE'],
  ['$KAZ', 'DEZ'], ['$KAZ', 'ANA'], ['$KAZ', 'GUD'], ['$KAZ', 'KAZ'], ['$SIG', 'SAM'], ['$SIG', 'SIG'], ['$SIG', 'KAK'],
  ['$DAV', 'SHA'], ['$DAV', 'PEA'], ['$DAV', 'DAV'], 
  ['$BOR', 'DEZ'], ['$BOR', 'UPL'], ['$BOR', 'BOR'], ['$BOR', 'VAR'], 
  // retune: transport lines and new links
  ['KBC', 'KUT'], ['BBL', 'BAT'], ['MTW', 'MES'], ['TLV', 'KAK'], ['TLV', 'SIG'], ['$SIG', 'TLV'], ['BMP', 'BOR'],
  ['RAB', 'VAR'], ['RAB', 'BOR'], ['$BOR', 'BMP'], ['$BOR', 'RAB'], ['STV', 'KAZ'], ['STV', 'GUD'], ['$KAZ', 'STV'],
  ['$TRN', 'TCS'], ['$TRN', 'GOR'], ['$TRN', 'KBC'], ['$TRN', 'KUT'], ['$TRN', 'BBL'], ['$TRN', 'BAT'], ['$MES', 'KBC'],
  ['$MES', 'MTW'], ['$MES', 'MES'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['MTS', 'KAZ'], ['MTS', 'GUD'], ['MTS', 'SIG'], ['MTS', 'KAK'], ['MTS', 'DAV'], ['MTS', 'UPL'], ['MTS', 'BOR'], ['MTS', 'VAR'],
  ['MTS', 'KUT'], ['MTS', 'MES'], ['MTS', 'BAT'], ['SVE', 'KAZ'], ['SVE', 'GUD'], ['SVE', 'SIG'], ['SVE', 'KAK'], ['SVE', 'DAV'],
  ['SVE', 'UPL'], ['SVE', 'BOR'], ['SVE', 'VAR'], ['SVE', 'KUT'], ['SVE', 'MES'], ['SVE', 'BAT'], ['KAZ', 'SIG'], ['KAZ', 'KAK'],
  ['KAZ', 'DAV'], ['KAZ', 'UPL'], ['KAZ', 'GOR'], ['KAZ', 'BOR'], ['KAZ', 'VAR'], ['KAZ', 'KUT'], ['KAZ', 'MES'], ['KAZ', 'BAT'],
  ['ANA', 'SIG'], ['ANA', 'KAK'], ['ANA', 'DAV'], ['ANA', 'UPL'], ['ANA', 'GOR'], ['ANA', 'BOR'], ['ANA', 'VAR'], ['ANA', 'KUT'],
  ['ANA', 'MES'], ['ANA', 'BAT'], ['GUD', 'SIG'], ['GUD', 'KAK'], ['GUD', 'DAV'], ['GUD', 'UPL'], ['GUD', 'GOR'], ['GUD', 'BOR'],
  ['GUD', 'VAR'], ['GUD', 'KUT'], ['GUD', 'MES'], ['GUD', 'BAT'], ['SIG', 'DAV'], ['SIG', 'UPL'], ['SIG', 'GOR'], ['SIG', 'BOR'],
  ['SIG', 'VAR'], ['SIG', 'KUT'], ['SIG', 'MES'], ['SIG', 'BAT'], ['KAK', 'DAV'], ['KAK', 'UPL'], ['KAK', 'GOR'], ['KAK', 'BOR'],
  ['KAK', 'VAR'], ['KAK', 'KUT'], ['KAK', 'MES'], ['KAK', 'BAT'], ['DAV', 'UPL'], ['DAV', 'GOR'], ['DAV', 'BOR'], ['DAV', 'VAR'],
  ['DAV', 'KUT'], ['DAV', 'MES'], ['DAV', 'BAT'], ['UPL', 'MES'], ['UPL', 'BAT'], ['GOR', 'MES'], ['GOR', 'BAT'], ['BOR', 'MES'],
  ['BOR', 'BAT'], ['VAR', 'MES'], ['VAR', 'BAT'], ['KUT', 'TBS'], ['MES', 'TBS'], ['BAT', 'TBS'], ['BMP', 'KBC'], ['RAB', 'KBC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
