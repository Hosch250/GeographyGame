// Germany destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Berlin (BER), Frankfurt (FRA) and Munich (MUC) are the hubs; the ICE joins them and regional trains reach the rest.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'GermanyDeck',
  title: 'Germany',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 0.72, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  berlin: [
    ['BER', 'Berlin Brandenburg Airport', 0.5, 2],
    ['BRA', 'Brandenburg Gate', 0.5, 2],
    ['REI', 'Reichstag dome', 0.5, 1],
    ['WAL', 'Berlin Wall Memorial', 0.5, 1],
    ['ESG', 'East Side Gallery', 0.5, 1],
    ['MUS', 'Museum Island', 0.5, 1],
    ['HOL', 'Holocaust Memorial', 0.5, 1],
    ['CHE', 'Checkpoint Charlie', 0.5, 2],
    ['TEC', 'Berlin techno club', 0.5, 1, 'pm'],
    ['POT', 'Potsdam\'s Sanssouci', 1, 2],
  ],
  north: [
    ['HAM', 'Hamburg\'s Speicherstadt', 1, 1],
    ['ELB', 'Elbphilharmonie concert', 0.5, 1, 'pm'],
    ['MIN', 'Miniatur Wunderland', 0.5, 1],
    ['LUB', 'Lübeck', 1, 1],
    ['RUG', 'Rügen chalk cliffs', 1, 1],
    ['SYL', 'Sylt', 1, 1],
    ['BRE', 'Bremen', 1, 1],
  ],
  east: [
    ['DRE', 'Dresden\'s Frauenkirche', 1, 1],
    ['SAX', 'Saxon Switzerland\'s Bastei Bridge', 1, 1],
    ['LEI', 'Leipzig', 1, 2],
    ['WEI', 'Weimar', 1, 1],
    ['WAR', 'Wartburg Castle', 1, 1],
    ['QUE', 'Quedlinburg', 1, 1],
    ['HAR', 'Harz Mountains steam train', 1, 1],
  ],
  rhineAndTheWest: [
    ['FRA', 'Frankfurt Airport', 0.5, 2],
    ['FRM', 'Frankfurt\'s Römerberg', 0.5, 2],
    ['COL', 'Cologne Cathedral', 0.5, 2],
    ['KOL', 'Kölsch beer hall', 0.5, 1, 'pm'],
    ['RHI', 'Rhine Valley cruise', 1, 2],
    ['LOR', 'Lorelei Rock', 0.5, 2],
    ['ELT', 'Burg Eltz', 1, 2],
    ['MOS', 'Moselle wine villages', 1, 2],
    ['HEI', 'Heidelberg Castle', 1, 2],
    ['AAC', 'Aachen Cathedral', 1, 2],
    ['TRI', 'Trier\'s Porta Nigra', 1, 2],
    ['DUS', 'Düsseldorf\'s Altstadt', 1, 2],
  ],
  southwest: [
    ['BLF', 'Black Forest', 1, 1],
    ['TRB', 'Triberg waterfalls and cuckoo clocks', 1, 1],
    ['BAD', 'Baden-Baden spa', 1, 1],
    ['FRE', 'Freiburg', 1, 1],
    ['EUP', 'Europa-Park', 1, 1],
    ['STU', 'Stuttgart car museums', 1, 2],
    ['HOH', 'Hohenzollern Castle', 1, 1],
    ['CON', 'Lake Constance', 1, 1],
  ],
  bavaria: [
    ['MUC', 'Munich Airport', 0.5, 2],
    ['MAR', 'Munich\'s Marienplatz', 0.5, 2],
    ['HBH', 'Hofbräuhaus', 0.5, 1, 'pm'],
    ['OKT', 'Oktoberfest', 1, 2],
    ['NSW', 'Neuschwanstein', 1, 2],
    ['LIN', 'Linderhof', 1, 2],
    ['ZUG', 'Zugspitze', 1, 2],
    ['BGD', 'Berchtesgaden and Königssee', 1, 2],
    ['DAC', 'Dachau Memorial', 0.5, 2],
    ['ROT', 'Rothenburg ob der Tauber', 1, 2],
    ['NUR', 'Nuremberg', 1, 2],
    ['BAM', 'Bamberg smoked beer', 1, 2],
    ['WUR', 'Würzburg Residence', 1, 2],
    ['REG', 'Regensburg', 1, 2],
  ],
  experiences: [
    ['XMA', 'Christmas market', 0.5, 1, 'pm'],
    ['BGT', 'Beer garden', 0.5, 1],
  ],
  transport: [
    ['$ICE', 'ICE train', 0.5, 2],
    ['$REG', 'Regional train', 0.5, 1],
    ['$AUT', 'Autobahn rental car', 0.5, 1],
    ['$RHB', 'Rhine boat', 0.5, 1],
    ['$UBN', 'U-Bahn', 0.5, 1],
  ],
};

export const links = [
  // Berlin and the north
  ['BER', 'BRA'], ['BRA', 'REI'], ['BRA', 'HOL'], ['HOL', 'CHE'], ['MUS', 'BRA'], ['WAL', 'MUS'], ['ESG', 'TEC'],
  ['TEC', 'WAL'], ['CHE', 'ESG'], ['POT', 'BER'], ['HAM', 'ELB'], ['HAM', 'MIN'], ['LUB', 'HAM'], ['RUG', 'LUB'],
  ['SYL', 'HAM'], ['BRE', 'HAM'], ['HAM', 'BER'],
  // the east
  ['DRE', 'SAX'], ['LEI', 'DRE'], ['LEI', 'WEI'], ['WEI', 'WAR'], ['QUE', 'HAR'], ['LEI', 'QUE'], ['LEI', 'BER'],
  ['DRE', 'BER'],
  // the Rhine and the west
  ['FRA', 'FRM'], ['FRM', 'RHI'], ['RHI', 'LOR'], ['LOR', 'ELT'], ['ELT', 'MOS'], ['MOS', 'TRI'], ['COL', 'KOL'],
  ['COL', 'AAC'], ['COL', 'DUS'], ['COL', 'RHI'], ['FRA', 'HEI'], ['BRE', 'DUS'], ['FRA', 'WAR'],
  // the southwest
  ['HEI', 'STU'], ['STU', 'HOH'], ['HOH', 'CON'], ['BLF', 'TRB'], ['TRB', 'FRE'], ['FRE', 'EUP'], ['BAD', 'BLF'],
  ['BAD', 'HEI'], ['FRE', 'CON'],
  // Bavaria
  ['MUC', 'MAR'], ['MAR', 'HBH'], ['HBH', 'OKT'], ['MUC', 'DAC'], ['NSW', 'LIN'], ['LIN', 'ZUG'], ['ZUG', 'MUC'],
  ['BGD', 'MUC'], ['ROT', 'WUR'], ['WUR', 'BAM'], ['BAM', 'NUR'], ['NUR', 'REG'], ['REG', 'MUC'], ['NUR', 'MUC'],
  ['CON', 'NSW'], ['WUR', 'FRA'], ['STU', 'ROT'], ['LEI', 'NUR'],
  // experiences
  ['XMA', 'NUR'], ['BGT', 'HBH'],
  // transport
  ['$ICE', 'BER'], ['$ICE', 'FRA'], ['$ICE', 'MUC'], ['$ICE', 'HAM'], ['$ICE', 'COL'], ['$ICE', 'LEI'],
  ['$ICE', 'NUR'], ['$ICE', 'STU'], ['$ICE', 'DRE'], ['$REG', 'POT'], ['$REG', 'LUB'], ['$REG', 'QUE'],
  ['$REG', 'NSW'], ['$REG', 'BGD'], ['$REG', 'TRB'], ['$REG', 'ROT'], ['$AUT', 'BLF'], ['$AUT', 'MOS'],
  ['$AUT', 'HAR'], ['$AUT', 'NSW'], ['$AUT', 'RUG'], ['$RHB', 'RHI'], ['$RHB', 'LOR'], ['$RHB', 'COL'],
  ['$RHB', 'MOS'], ['$UBN', 'BER'], ['$UBN', 'BRA'], ['$UBN', 'MAR'], ['$UBN', 'MUC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
