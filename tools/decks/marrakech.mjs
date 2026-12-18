// Marrakech destination deck (Grand Tour plan). City deck under Morocco. Not balanced yet.
// Day trips leave from the Bab Doukkala bus station, the train station in Gueliz or Menara Airport (RAK); grand taxis wait at Bab er Rob.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'MarrakechDeck',
  title: 'Marrakech',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  jemaaElFnaa: [
    ['JEM', 'Jemaa el-Fnaa at dusk', 0.5, 2, 'pm'],
    ['FOO', 'Night food stalls', 0.5, 2, 'pm'],
    ['ROO', 'Café rooftop over the square', 0.5, 2, 'pm'],
    ['KOU', 'Koutoubia Mosque', 0.5, 2],
    ['JUI', 'Orange juice and snail stalls', 0.5, 2],
  ],
  souks: [
    ['SOU', 'The souks', 0.5, 2],
    ['SPI', 'Spice square (Rahba Kedima)', 0.5, 2],
    ['DYE', 'Dyers\' souk', 0.5, 2],
    ['LEA', 'Leather souk', 0.5, 2],
    ['CAR', 'Carpet auction', 0.5, 2],
    ['MET', 'Metalworkers\' souk', 0.5, 2],
    ['FON', 'Mouassine fountain', 0.5, 2],
  ],
  medinaNorth: [
    ['BEN', 'Ben Youssef Madrasa', 0.5, 2],
    ['MDM', 'Musée de Marrakech', 0.5, 2],
    ['SEC', 'Le Jardin Secret', 0.5, 2],
    ['TAN', 'The tanneries', 0.5, 2, 'am'],
    ['PHO', 'Maison de la Photographie', 0.5, 2],
    ['DAR', 'Dar el Bacha', 0.5, 2],
  ],
  kasbahAndTheMellah: [
    ['BAH', 'Bahia Palace', 0.5, 2],
    ['BAD', 'El Badi Palace', 0.5, 2],
    ['SAD', 'Saadian Tombs', 0.5, 2],
    ['MEL', 'The Mellah and its spice market', 0.5, 2],
    ['DSI', 'Dar Si Said museum', 0.5, 2],
    ['BAB', 'Bab Agnaou gate', 0.5, 2],
  ],
  riadsAndHammams: [
    ['HAM', 'Hammam scrub', 0.5, 2],
    ['RIA', 'Riad dinner', 0.5, 2, 'pm'],
    ['COO', 'Moroccan cooking class', 0.5, 2],
    ['TEA', 'Mint tea ceremony', 0.5, 2],
  ],
  guelizAndTheGardens: [
    ['MAJ', 'Jardin Majorelle', 0.5, 2, 'am'],
    ['YSL', 'Musée Yves Saint Laurent', 0.5, 2],
    ['MEN', 'Menara Gardens', 0.5, 2],
    ['AGD', 'Agdal Gardens', 0.5, 2],
    ['GUE', 'Gueliz cafés and galleries', 0.5, 2],
    ['MAC', 'MACAAL art museum', 0.5, 2],
    ['CYB', 'Cyber Park', 0.5, 2],
  ],
  palmeraie: [
    ['PAL', 'Palmeraie camel ride', 0.5, 2],
    ['QUA', 'Quad bikes in the Palmeraie', 0.5, 2],
    ['ANI', 'Anima Garden', 0.5, 2],
    ['BAL', 'Hot-air balloon at dawn', 0.5, 2, 'am'],
  ],
  dayTrips: [
    ['OUR', 'Ourika Valley', 1, 2],
    ['IML', 'Imlil and Toubkal foothills', 1, 2],
    ['AGA', 'Agafay Desert dinner', 0.5, 2, 'pm'],
    ['ESS', 'Essaouira', 1, 2],
    ['OUZ', 'Ouzoud Falls', 1, 2],
    ['AIT', 'Aït Benhaddou', 1, 2],
    ['OUA', 'Ouarzazate film studios', 1, 2],
    ['TIZ', 'Tizi n\'Tichka pass', 1, 2],
    ['LAL', 'Lalla Takerkoust lake', 0.5, 2],
    ['ASN', 'Asni Saturday market', 0.5, 2, 'am'],
    ['RAK', 'Marrakech Menara Airport', 0.5, 2],
  ],
  transport: [
    ['$CAL', 'Calèche horse carriage', 0.5, 2],
    ['$TAX', 'Petit taxi', 0.5, 2],
    ['$GTX', 'Grand taxi', 0.5, 2],
    ['$ONC', 'ONCF train from Marrakech station', 0.5, 2],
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
