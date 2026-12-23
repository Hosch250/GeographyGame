// Czechia destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Prague (PRG) is the hub; České dráhy and RegioJet trains reach Plzeň, Brno and Olomouc, and buses run to Český Krumlov.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'CzechiaDeck',
  title: 'Czechia',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.7 (mean 0.75, 0.2% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  prague: [
    ['PRG', 'Prague Airport', 0.5, 4],
    ['CAS', 'Prague Castle', 0.5, 4],
    ['VIT', 'St Vitus Cathedral', 0.5, 4],
    ['CHB', 'Charles Bridge at dawn', 0.5, 3, 'am'],
    ['OTS', 'Old Town Square', 0.5, 4],
    ['AST', 'Astronomical Clock', 0.5, 4],
    ['JEW', 'Jewish Quarter', 0.5, 4],
    ['LEN', 'Lennon Wall', 0.5, 4],
    ['PET', 'Petřín', 0.5, 4],
    ['VYS', 'Vyšehrad', 0.5, 4],
    ['DAN', 'Dancing House', 0.5, 4],
    ['BLK', 'Black light theatre', 0.5, 3, 'pm'],
    ['BEE', 'Beer hall', 0.5, 3, 'pm'],
    ['CON', 'Church concert', 0.5, 3, 'pm'],
    ['STR', 'Strahov Library', 0.5, 4],
  ],
  centralBohemia: [
    ['KUT', 'Kutná Hora\'s Sedlec Ossuary', 1, 3],
    ['KAR', 'Karlštejn Castle', 1, 3],
    ['KON', 'Konopiště', 1, 3],
    ['KRI', 'Křivoklát', 1, 3],
    ['TER', 'Terezín', 1, 3],
    ['MEL', 'Mělník wine', 1, 3],
    ['LID', 'Lidice', 0.5, 3],
  ],
  westBohemia: [
    ['PIL', 'Pilsner Urquell brewery', 1, 3],
    ['KVA', 'Karlovy Vary', 1, 3],
    ['MAR', 'Mariánské Lázně', 1, 3],
    ['LOK', 'Loket Castle', 1, 3],
    ['FRA', 'Františkovy Lázně', 1, 3],
  ],
  southBohemia: [
    ['CKR', 'Český Krumlov', 1, 4],
    ['CKC', 'Český Krumlov Castle', 0.5, 3],
    ['CKB', 'Rafting the Vltava', 0.5, 3],
    ['BUD', 'Budweiser Budvar brewery', 1, 4],
    ['HLU', 'Hluboká Castle', 1, 3],
    ['HOL', 'Holašovice', 1, 3],
    ['TRE', 'Třeboň ponds', 1, 3],
    ['LIP', 'Lipno treetop walk', 1, 3],
    ['SUM', 'Šumava forests', 1, 3],
    ['TEL', 'Telč', 1, 3],
  ],
  northBohemia: [
    ['BOH', 'Bohemian Switzerland\'s Pravčická brána', 1, 3],
    ['KAM', 'Kamenice gorge boats', 1, 3],
    ['PAR', 'Bohemian Paradise rock towns', 1, 3],
    ['ADR', 'Adršpach rocks', 1, 3],
    ['KRK', 'Krkonoše', 1, 3],
    ['SNE', 'Sněžka', 1, 3],
    ['LIB', 'Liberec\'s Ještěd', 1, 3],
  ],
  moravia: [
    ['BRQ', 'Brno', 1, 4],
    ['VIL', 'Villa Tugendhat', 0.5, 4],
    ['SPI', 'Špilberk Castle', 0.5, 4],
    ['OSS', 'Brno ossuary', 0.5, 4],
    ['MAC', 'Macocha Abyss', 1, 4],
    ['PUN', 'Punkva Caves', 1, 4],
    ['LVA', 'Lednice-Valtice', 1, 4],
    ['MIK', 'Mikulov wine', 1, 4],
    ['PAL', 'Pálava hills', 1, 4],
    ['KRO', 'Kroměříž gardens', 1, 4],
    ['OLO', 'Olomouc', 1, 4],
    ['HOS', 'Holy Hill', 0.5, 4],
    ['TRB', 'Třebíč', 1, 4],
    ['ZLE', 'Zlín', 1, 4],
    ['STV', 'Štramberk', 1, 4],
    ['PUS', 'Pustevny', 1, 4],
  ],
  foodAndDrink: [
    ['SVI', 'Svíčková', 0.5, 3],
    ['TRD', 'Trdelník', 0.5, 3],
    ['BEC', 'Becherovka', 0.5, 3],
  ],
  transport: [
    ['$TRN', 'České dráhy train', 0.5, 3],
    ['$RGJ', 'RegioJet', 0.5, 3],
    ['$TRM', 'Tram', 0.5, 3],
    ['$CAR', 'Rental car', 0.5, 3],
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
