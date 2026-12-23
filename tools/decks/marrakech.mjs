// Marrakech destination deck (Grand Tour plan). City deck under Morocco. Not balanced yet.
// Day trips leave from the Bab Doukkala bus station, the train station in Gueliz or Menara Airport (RAK); grand taxis wait at Bab er Rob.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MarrakechDeck',
  title: 'Marrakech',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 0.75, 0.4% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  jemaaElFnaa: [
    ['JEM', 'Jemaa el-Fnaa at dusk', 0.5, 2, 'pm'],
    ['FOO', 'Night food stalls', 0.5, 1, 'pm'],
    ['ROO', 'Café rooftop over the square', 0.5, 3, 'pm'],
    ['KOU', 'Koutoubia Mosque', 0.5, 3],
    ['JUI', 'Orange juice and snail stalls', 0.5, 3],
  ],
  souks: [
    ['SOU', 'The souks', 0.5, 3],
    ['SPI', 'Spice square (Rahba Kedima)', 0.5, 3],
    ['DYE', 'Dyers\' souk', 0.5, 3],
    ['LEA', 'Leather souk', 0.5, 3],
    ['CAR', 'Carpet auction', 0.5, 3],
    ['MET', 'Metalworkers\' souk', 0.5, 3],
    ['FON', 'Mouassine fountain', 0.5, 3],
  ],
  medinaNorth: [
    ['BEN', 'Ben Youssef Madrasa', 0.5, 3],
    ['MDM', 'Musée de Marrakech', 0.5, 3],
    ['SEC', 'Le Jardin Secret', 0.5, 3],
    ['TAN', 'The tanneries', 0.5, 3, 'am'],
    ['PHO', 'Maison de la Photographie', 0.5, 3],
    ['DAR', 'Dar el Bacha', 0.5, 3],
  ],
  kasbahAndTheMellah: [
    ['BAH', 'Bahia Palace', 0.5, 3],
    ['BAD', 'El Badi Palace', 0.5, 3],
    ['SAD', 'Saadian Tombs', 0.5, 3],
    ['MEL', 'The Mellah and its spice market', 0.5, 3],
    ['DSI', 'Dar Si Said museum', 0.5, 3],
    ['BAB', 'Bab Agnaou gate', 0.5, 3],
  ],
  riadsAndHammams: [
    ['HAM', 'Hammam scrub', 0.5, 3],
    ['RIA', 'Riad dinner', 0.5, 3, 'pm'],
    ['COO', 'Moroccan cooking class', 0.5, 3],
    ['TEA', 'Mint tea ceremony', 0.5, 3],
  ],
  guelizAndTheGardens: [
    ['MAJ', 'Jardin Majorelle', 0.5, 3, 'am'],
    ['YSL', 'Musée Yves Saint Laurent', 0.5, 3],
    ['MEN', 'Menara Gardens', 0.5, 3],
    ['AGD', 'Agdal Gardens', 0.5, 3],
    ['GUE', 'Gueliz cafés and galleries', 0.5, 3],
    ['MAC', 'MACAAL art museum', 0.5, 3],
    ['CYB', 'Cyber Park', 0.5, 3],
  ],
  palmeraie: [
    ['PAL', 'Palmeraie camel ride', 0.5, 3],
    ['QUA', 'Quad bikes in the Palmeraie', 0.5, 3],
    ['ANI', 'Anima Garden', 0.5, 3],
    ['BAL', 'Hot-air balloon at dawn', 0.5, 2, 'am'],
  ],
  dayTrips: [
    ['OUR', 'Ourika Valley', 1, 3],
    ['IML', 'Imlil and Toubkal foothills', 1, 3],
    ['AGA', 'Agafay Desert dinner', 0.5, 3, 'pm'],
    ['ESS', 'Essaouira', 1, 3],
    ['OUZ', 'Ouzoud Falls', 1, 3],
    ['AIT', 'Aït Benhaddou', 1, 3],
    ['OUA', 'Ouarzazate film studios', 1, 3],
    ['TIZ', 'Tizi n\'Tichka pass', 1, 3],
    ['LAL', 'Lalla Takerkoust lake', 0.5, 3],
    ['ASN', 'Asni Saturday market', 0.5, 3, 'am'],
    ['RAK', 'Marrakech Menara Airport', 0.5, 4],
  ],
  transport: [
    ['$CAL', 'Calèche horse carriage', 0.5, 3],
    ['$TAX', 'Petit taxi', 0.5, 3],
    ['$GTX', 'Grand taxi', 0.5, 3],
    ['$ONC', 'ONCF train from Marrakech station', 0.5, 3],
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
  ['$CAL', 'JEM'], ['$CAL', 'KOU'], ['$CAL', 'MAJ'], ['$CAL', 'MEN'], ['$CAL', 'BAH'], ['$TAX', 'JEM'],
  ['$TAX', 'GUE'], ['$TAX', 'MAJ'], ['$TAX', 'RAK'], ['$TAX', 'BAB'], ['$GTX', 'BAB'], ['$GTX', 'OUR'],
  ['$GTX', 'IML'], ['$GTX', 'ESS'], ['$GTX', 'OUZ'], ['$GTX', 'AIT'], ['$ONC', 'GUE'], ['$ONC', 'RAK'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
