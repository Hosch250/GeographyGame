// Czechia destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Prague (PRG) is the hub; České dráhy and RegioJet trains reach Plzeň, Brno and Olomouc, and buses run to Český Krumlov.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CzechiaDeck',
  title: 'Czechia',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 5.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  prague: [
    ['PRG', 'Prague Airport', 0.5, 3],
    ['CAS', 'Prague Castle', 0.5, 2],
    ['VIT', 'St Vitus Cathedral', 0.5, 2],
    ['CHB', 'Charles Bridge at dawn', 0.5, 2, 'am'],
    ['OTS', 'Old Town Square', 0.5, 2],
    ['AST', 'Astronomical Clock', 0.5, 2],
    ['JEW', 'Jewish Quarter', 0.5, 2],
    ['LEN', 'Lennon Wall', 0.5, 2],
    ['PET', 'Petřín', 0.5, 2],
    ['VYS', 'Vyšehrad', 0.5, 2],
    ['DAN', 'Dancing House', 0.5, 2],
    ['BLK', 'Black light theatre', 0.5, 2, 'pm'],
    ['BEE', 'Beer hall', 0.5, 2, 'pm'],
    ['CON', 'Church concert', 0.5, 2, 'pm'],
    ['STR', 'Strahov Library', 0.5, 2],
  ],
  centralBohemia: [
    ['KUT', 'Kutná Hora\'s Sedlec Ossuary', 1, 2],
    ['KAR', 'Karlštejn Castle', 1, 2],
    ['KON', 'Konopiště', 1, 2],
    ['KRI', 'Křivoklát', 1, 2],
    ['TER', 'Terezín', 1, 2],
    ['MEL', 'Mělník wine', 1, 2],
    ['LID', 'Lidice', 0.5, 2],
  ],
  westBohemia: [
    ['PIL', 'Pilsner Urquell brewery', 1, 2],
    ['KVA', 'Karlovy Vary', 1, 2],
    ['MAR', 'Mariánské Lázně', 1, 2],
    ['LOK', 'Loket Castle', 1, 2],
    ['FRA', 'Františkovy Lázně', 1, 2],
  ],
  southBohemia: [
    ['CKR', 'Český Krumlov', 1, 2],
    ['CKC', 'Český Krumlov Castle', 0.5, 2],
    ['CKB', 'Rafting the Vltava', 0.5, 2],
    ['BUD', 'Budweiser Budvar brewery', 1, 2],
    ['HLU', 'Hluboká Castle', 1, 2],
    ['HOL', 'Holašovice', 1, 2],
    ['TRE', 'Třeboň ponds', 1, 2],
    ['LIP', 'Lipno treetop walk', 1, 2],
    ['SUM', 'Šumava forests', 1, 2],
    ['TEL', 'Telč', 1, 2],
  ],
  northBohemia: [
    ['BOH', 'Bohemian Switzerland\'s Pravčická brána', 1, 2],
    ['KAM', 'Kamenice gorge boats', 1, 2],
    ['PAR', 'Bohemian Paradise rock towns', 1, 2],
    ['ADR', 'Adršpach rocks', 1, 2],
    ['KRK', 'Krkonoše', 1, 2],
    ['SNE', 'Sněžka', 1, 2],
    ['LIB', 'Liberec\'s Ještěd', 1, 2],
  ],
  moravia: [
    ['BRQ', 'Brno', 1, 3],
    ['VIL', 'Villa Tugendhat', 0.5, 2],
    ['SPI', 'Špilberk Castle', 0.5, 2],
    ['OSS', 'Brno ossuary', 0.5, 2],
    ['MAC', 'Macocha Abyss', 1, 3],
    ['PUN', 'Punkva Caves', 1, 2],
    ['LVA', 'Lednice-Valtice', 1, 3],
    ['MIK', 'Mikulov wine', 1, 2],
    ['PAL', 'Pálava hills', 1, 2],
    ['KRO', 'Kroměříž gardens', 1, 2],
    ['OLO', 'Olomouc', 1, 3],
    ['HOS', 'Holy Hill', 0.5, 2],
    ['TRB', 'Třebíč', 1, 3],
    ['ZLE', 'Zlín', 1, 2],
    ['STV', 'Štramberk', 1, 2],
    ['PUS', 'Pustevny', 1, 2],
  ],
  foodAndDrink: [
    ['SVI', 'Svíčková', 0.5, 2],
    ['TRD', 'Trdelník', 0.5, 2],
    ['BEC', 'Becherovka', 0.5, 2],
  ],
  transport: [
    ['$TRN', 'České dráhy train', 0.5, 2],
    ['$RGJ', 'RegioJet', 0.5, 2],
    ['$TRM', 'Tram', 0.5, 2],
    ['$CAR', 'Rental car', 0.5, 2],
  ],
};

export const links = [
  // Prague
  ['PRG', 'CAS'], ['CAS', 'VIT'], ['CAS', 'STR'], ['STR', 'PET'], ['CAS', 'CHB'], ['CHB', 'LEN'], ['CHB', 'OTS'],
  ['OTS', 'AST'], ['OTS', 'JEW'], ['DAN', 'VYS'], ['PET', 'LEN'], ['BLK', 'OTS'], ['BEE', 'OTS'], ['CON', 'OTS'],
  ['DAN', 'CHB'], ['SVI', 'BEE'], ['TRD', 'OTS'],
  // Bohemia
  ['KUT', 'PRG'], ['KAR', 'PRG'], ['KON', 'KAR'], ['KRI', 'KAR'], ['TER', 'MEL'], ['MEL', 'PRG'], ['LID', 'PRG'],
  ['PIL', 'PRG'], ['PIL', 'MAR'], ['MAR', 'FRA'], ['KVA', 'LOK'], ['KVA', 'MAR'], ['BEC', 'KVA'], ['CKR', 'CKC'],
  ['CKC', 'CKB'], ['CKR', 'BUD'], ['BUD', 'HLU'], ['HLU', 'HOL'], ['HOL', 'CKR'], ['TRE', 'BUD'], ['LIP', 'CKR'],
  ['SUM', 'LIP'], ['TEL', 'TRE'], ['TEL', 'TRB'], ['BUD', 'PRG'], ['PIL', 'SUM'], ['BOH', 'KAM'], ['BOH', 'PRG'],
  ['PAR', 'LIB'], ['PAR', 'ADR'], ['ADR', 'KRK'], ['KRK', 'SNE'], ['LIB', 'PRG'], ['TER', 'BOH'],
  // Moravia
  ['BRQ', 'VIL'], ['BRQ', 'SPI'], ['BRQ', 'OSS'], ['MAC', 'PUN'], ['MAC', 'BRQ'], ['LVA', 'MIK'], ['MIK', 'PAL'],
  ['LVA', 'BRQ'], ['KRO', 'OLO'], ['OLO', 'HOS'], ['KRO', 'ZLE'], ['ZLE', 'STV'], ['STV', 'PUS'], ['TRB', 'BRQ'],
  ['BRQ', 'PRG'], ['OLO', 'PRG'],
  // transport
  ['$TRN', 'PRG'], ['$TRN', 'KUT'], ['$TRN', 'KAR'], ['$TRN', 'PIL'], ['$TRN', 'KVA'], ['$TRN', 'BUD'],
  ['$TRN', 'BRQ'], ['$TRN', 'OLO'], ['$TRN', 'LIB'], ['$RGJ', 'PRG'], ['$RGJ', 'BRQ'], ['$RGJ', 'OLO'],
  ['$RGJ', 'CKR'], ['$RGJ', 'PIL'], ['$RGJ', 'KVA'], ['$TRM', 'CAS'], ['$TRM', 'OTS'], ['$TRM', 'VYS'],
  ['$TRM', 'DAN'], ['$TRM', 'PET'], ['$CAR', 'CKR'], ['$CAR', 'BOH'], ['$CAR', 'PAR'], ['$CAR', 'LVA'],
  ['$CAR', 'MAC'], ['$CAR', 'SUM'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
