// Tbilisi destination deck (Grand Tour plan). City deck under Georgia. Not balanced yet.
// Day trips leave from Didube station for the Military Highway and Mtskheta, Ortachala for Kakheti, Tbilisi Central for the trains west, or Tbilisi Airport (TBS).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TbilisiDeck',
  title: 'Tbilisi',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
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
    ['PEA', 'Bridge of Peace', 0.5, 2, 'pm'],
    ['RIK', 'Rike Park', 0.5, 2],
    ['BET', 'Betlemi stairs', 0.5, 2],
  ],
  rustaveliAndSololaki: [
    ['RUS', 'Rustaveli Avenue', 0.5, 2],
    ['NAT', 'Georgian National Museum', 0.5, 2],
    ['OPE', 'Opera and Ballet Theatre', 0.5, 2, 'pm'],
    ['PAR', 'Parliament', 0.5, 2],
    ['SOL', 'Sololaki house entrances', 0.5, 2],
    ['ART', 'Art Museum of Georgia', 0.5, 2],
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
  ],
  foodAndWine: [
    ['KHA', 'Khachapuri', 0.5, 2],
    ['KHI', 'Khinkali', 0.5, 2],
    ['SUP', 'Supra feast', 0.5, 2, 'pm'],
    ['WIN', 'Natural wine bar', 0.5, 2, 'pm'],
    ['CHA', 'Chacha tasting', 0.5, 2, 'pm'],
    ['CHU', 'Churchkhela', 0.5, 2],
    ['POL', 'Polyphonic singing', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['MTS', 'Mtskheta\'s Jvari Monastery', 0.5, 2],
    ['SVE', 'Svetitskhoveli Cathedral', 0.5, 2],
    ['KAZ', 'Kazbegi and Gergeti Trinity Church', 1, 2],
    ['ANA', 'Ananuri fortress', 0.5, 2],
    ['GUD', 'Gudauri paragliding', 1, 2],
    ['SIG', 'Sighnaghi', 1, 2],
    ['KAK', 'Kakheti wineries', 1, 2],
    ['DAV', 'David Gareja', 1, 2],
    ['UPL', 'Uplistsikhe cave town', 1, 2],
    ['GOR', 'Gori', 0.5, 2],
    ['BOR', 'Borjomi', 1, 2],
    ['VAR', 'Vardzia cave monastery', 1, 2],
    ['KUT', 'Kutaisi and Prometheus Cave', 1, 2],
    ['MES', 'Mestia, Svaneti', 1, 2],
    ['BAT', 'Batumi', 1, 2],
    ['TBS', 'Tbilisi Airport', 0.5, 2],
  ],
  transport: [
    ['$CAB', 'Narikala cable car', 0.5, 2],
    ['$FUN', 'Mtatsminda funicular', 0.5, 2],
    ['$MET', 'Tbilisi Metro', 0.5, 2],
    ['$MAR', 'Marshrutka', 0.5, 2],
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
  ['$CAB', 'RIK'], ['$CAB', 'NAR'], ['$FUN', 'SOL'], ['$FUN', 'MTA'], ['$MET', 'RUS'], ['$MET', 'PAR'],
  ['$MET', 'MAR'], ['$MET', 'DEZ'], ['$MET', 'SAM'], ['$MAR', 'DEZ'], ['$MAR', 'MTS'], ['$MAR', 'KAZ'],
  ['$MAR', 'SIG'], ['$MAR', 'KAK'], ['$MAR', 'GOR'], ['$MAR', 'BOR'], ['$MAR', 'KUT'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
