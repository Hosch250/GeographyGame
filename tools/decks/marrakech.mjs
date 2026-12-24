// Marrakech destination deck (Grand Tour plan). City deck under Morocco. Not balanced yet.
// Day trips leave from the Bab Doukkala bus station, the train station in Gueliz or Menara Airport (RAK); grand taxis wait at Bab er Rob.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MarrakechDeck',
  title: 'Marrakech',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.97, 0.2% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  jemaaElFnaa: [
    ['JEM', 'Jemaa el-Fnaa at dusk', 0.5, 1, 'pm'],
    ['FOO', 'Night food stalls', 0.5, 1, 'pm'],
    ['ROO', 'Café rooftop over the square', 0.5, 1, 'pm'],
    ['KOU', 'Koutoubia Mosque', 0.5, 2],
    ['JUI', 'Orange juice and snail stalls', 0.5, 1],
    ['SNL', 'Snail soup stall', 0.5, 1],
    ['STY', 'Storytellers\' circle', 0.5, 1],
  ],
  souks: [
    ['SOU', 'The souks', 0.5, 2],
    ['SPI', 'Spice square (Rahba Kedima)', 0.5, 1],
    ['DYE', 'Dyers\' souk', 0.5, 2],
    ['LEA', 'Leather souk', 0.5, 2],
    ['CAR', 'Carpet auction', 0.5, 2],
    ['MET', 'Metalworkers\' souk', 0.5, 2],
    ['FON', 'Mouassine fountain', 0.5, 2],
    ['SEM', 'Souk Semmarine', 0.5, 2],
    ['LNT', 'Lantern souk', 0.5, 2],
  ],
  medinaNorth: [
    ['BEN', 'Ben Youssef Madrasa', 0.5, 2],
    ['MDM', 'Musée de Marrakech', 0.5, 1],
    ['SEC', 'Le Jardin Secret', 0.5, 2],
    ['TAN', 'The tanneries', 0.5, 1, 'am'],
    ['PHO', 'Maison de la Photographie', 0.5, 1],
    ['DAR', 'Dar el Bacha', 0.5, 2],
    ['MMS', 'Mouassine Museum', 0.5, 1],
    ['DBJ', 'Dar Bellarj', 0.5, 1],
  ],
  kasbahAndTheMellah: [
    ['BAH', 'Bahia Palace', 0.5, 2],
    ['BAD', 'El Badi Palace', 0.5, 2],
    ['SAD', 'Saadian Tombs', 0.5, 2],
    ['MEL', 'The Mellah and its spice market', 0.5, 2],
    ['DSI', 'Dar Si Said museum', 0.5, 2],
    ['BAB', 'Bab Agnaou gate', 0.5, 2],
    ['TSK', 'Tiskiwin Museum', 0.5, 1],
  ],
  riadsAndHammams: [
    ['HAM', 'Hammam scrub', 0.5, 1],
    ['RIA', 'Riad dinner', 0.5, 1, 'pm'],
    ['COO', 'Moroccan cooking class', 0.5, 1],
    ['TEA', 'Mint tea ceremony', 0.5, 1],
  ],
  guelizAndTheGardens: [
    ['MAJ', 'Jardin Majorelle', 0.5, 1, 'am'],
    ['YSL', 'Musée Yves Saint Laurent', 0.5, 2],
    ['MEN', 'Menara Gardens', 0.5, 2],
    ['AGD', 'Agdal Gardens', 0.5, 2],
    ['GUE', 'Gueliz cafés and galleries', 0.5, 2],
    ['MAC', 'MACAAL art museum', 0.5, 2],
    ['CYB', 'Cyber Park', 0.5, 2],
    ['GCP', 'Grand Café de la Poste', 0.5, 2],
    ['MCE', 'Gueliz central market', 0.5, 2],
  ],
  palmeraie: [
    ['PAL', 'Palmeraie camel ride', 0.5, 1],
    ['QUA', 'Quad bikes in the Palmeraie', 0.5, 1],
    ['ANI', 'Anima Garden', 0.5, 1],
    ['BAL', 'Hot-air balloon at dawn', 0.5, 1, 'am'],
    ['POO', 'Pool day at a palm resort', 0.5, 1],
  ],
  dayTrips: [
    ['OUR', 'Ourika Valley', 1, 2],
    ['IML', 'Imlil and Toubkal foothills', 1, 1],
    ['AGA', 'Agafay Desert dinner', 0.5, 1, 'pm'],
    ['ESS', 'Essaouira', 1, 1],
    ['OUZ', 'Ouzoud Falls', 1, 1],
    ['AIT', 'Aït Benhaddou', 1, 1],
    ['OUA', 'Ouarzazate film studios', 1, 1],
    ['TIZ', 'Tizi n\'Tichka pass', 1, 1],
    ['LAL', 'Lalla Takerkoust lake', 0.5, 1],
    ['ASN', 'Asni Saturday market', 0.5, 1, 'am'],
    ['RAK', 'Marrakech Menara Airport', 0.5, 1],
    ['SET', 'Setti Fatma waterfalls', 0.5, 1],
  ],
  transport: [
    ['$CAL', 'Calèche ride', 0.5, 2],
    ['$ALS', 'City bus', 0.5, 2],
    ['$TAX', 'Petit taxi', 0.5, 2],
    ['$B19', 'Airport bus 19', 0.5, 2],
    ['$GTO', 'Grand taxi to the Ourika', 0.5, 1],
    ['$GTI', 'Grand taxi to Imlil', 0.5, 1],
    ['$GTL', 'Grand taxi to Lalla Takerkoust', 0.5, 1],
    ['$CTM', 'Bus to Essaouira', 0.5, 2],
    ['$BDK', 'Bus from Bab Doukkala', 0.5, 2],
    ['$TCH', 'Bus over the Tichka', 0.5, 2],
  ],
};

export const links = [
  // Jemaa el-Fnaa
  ['JEM', 'FOO'], ['JEM', 'ROO'], ['JEM', 'JUI'], ['JEM', 'KOU'],
  // the souks
  ['JEM', 'SOU'], ['SOU', 'SPI'], ['SPI', 'CAR'], ['SOU', 'DYE'], ['DYE', 'FON'], ['FON', 'LEA'], ['LEA', 'MET'],
  ['MET', 'SOU'],
  // the northern medina
  ['SOU', 'BEN'], ['BEN', 'MDM'], ['MDM', 'SEC'], ['SEC', 'FON'], ['BEN', 'TAN'], ['PHO', 'BEN'], ['DAR', 'FON'],
  // the Kasbah and the Mellah
  ['KOU', 'BAB'], ['BAB', 'SAD'], ['SAD', 'BAD'], ['BAD', 'MEL'], ['MEL', 'BAH'], ['BAH', 'DSI'], ['DSI', 'JEM'],
  // riads and hammams
  ['HAM', 'RIA'], ['RIA', 'SOU'], ['COO', 'RIA'], ['TEA', 'ROO'],
  // Gueliz and the gardens
  ['KOU', 'CYB'], ['CYB', 'GUE'], ['GUE', 'MAJ'], ['MAJ', 'YSL'], ['GUE', 'MAC'], ['MEN', 'RAK'], ['MEN', 'CYB'],
  ['AGD', 'BAH'],
  // the Palmeraie
  ['PAL', 'QUA'], ['PAL', 'ANI'], ['PAL', 'BAL'], ['MAJ', 'PAL'],
  // day trips
  ['RAK', 'AGA'], ['AGA', 'LAL'], ['LAL', 'ASN'], ['ASN', 'IML'], ['OUR', 'ASN'], ['OUR', 'ANI'], ['TIZ', 'AIT'],
  ['AIT', 'OUA'], ['ASN', 'TIZ'], ['GUE', 'ESS'], ['PAL', 'OUZ'],
  // transport
  
  // retune: transport lines and new links
  ['LAL', 'AGA'],
  // retune: transport lines and new links
  ['$CAL', 'jemaaElFnaa'], ['$CAL', 'kasbahAndTheMellah'], ['$CAL', 'MEN'], ['$CAL', 'AGD'], ['$ALS', 'jemaaElFnaa'], ['$ALS', 'guelizAndTheGardens'], ['$ALS', 'kasbahAndTheMellah'],
  ['$TAX', 'guelizAndTheGardens'], ['$TAX', 'palmeraie'], ['$B19', 'RAK'], ['$B19', 'jemaaElFnaa'], ['$B19', 'guelizAndTheGardens'], ['$GTO', 'BAB'], ['$GTO', 'OUR'],
  ['$GTO', 'SET'], ['$GTI', 'BAB'], ['$GTI', 'ASN'], ['$GTI', 'IML'], ['$GTL', 'BAB'], ['$GTL', 'LAL'], ['$GTL', 'AGA'],
  ['$CTM', 'guelizAndTheGardens'], ['$CTM', 'ESS'], ['$BDK', 'medinaNorth'], ['$BDK', 'OUZ'], ['$TCH', 'guelizAndTheGardens'], ['$TCH', 'TIZ'], ['$TCH', 'AIT'],
  ['$TCH', 'OUA'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['ESS', 'OUR'], ['ESS', 'SET'], ['ESS', 'IML'], ['ESS', 'ASN'], ['ESS', 'LAL'], ['ESS', 'AGA'], ['ESS', 'TIZ'], ['ESS', 'AIT'],
  ['ESS', 'OUA'], ['ESS', 'OUZ'], ['ESS', 'RAK'], ['OUZ', 'OUR'], ['OUZ', 'SET'], ['OUZ', 'IML'], ['OUZ', 'ASN'], ['OUZ', 'LAL'],
  ['OUZ', 'AGA'], ['OUZ', 'TIZ'], ['OUZ', 'AIT'], ['OUZ', 'OUA'], ['OUZ', 'RAK'], ['TIZ', 'OUR'], ['TIZ', 'SET'], ['TIZ', 'IML'],
  ['TIZ', 'ASN'], ['TIZ', 'LAL'], ['TIZ', 'AGA'], ['TIZ', 'RAK'], ['AIT', 'OUR'], ['AIT', 'SET'], ['AIT', 'IML'], ['AIT', 'ASN'],
  ['AIT', 'LAL'], ['AIT', 'AGA'], ['AIT', 'RAK'], ['OUA', 'OUR'], ['OUA', 'SET'], ['OUA', 'IML'], ['OUA', 'ASN'], ['OUA', 'LAL'],
  ['OUA', 'AGA'], ['OUA', 'RAK'], ['RAK', 'IML'], ['RAK', 'OUR'], ['RAK', 'SET'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
