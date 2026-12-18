// Finland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Helsinki (HEL) is the hub; VR trains run north to Tampere, Oulu and Rovaniemi, and the Santa Claus Express sleeps the night to Lapland.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FinlandDeck',
  title: 'Finland',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.1 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  helsinki: [
    ['HEL', 'Helsinki-Vantaa Airport', 0.5, 2],
    ['SEN', 'Senate Square', 0.5, 1],
    ['USP', 'Uspenski Cathedral', 0.5, 1],
    ['TEM', 'Temppeliaukio rock church', 0.5, 1],
    ['SUO', 'Suomenlinna', 1, 1],
    ['MAR', 'Market Square and Old Market Hall', 0.5, 1],
    ['ESP', 'Esplanadi', 0.5, 1],
    ['OOD', 'Oodi library', 0.5, 1],
    ['ATE', 'Ateneum', 0.5, 1],
    ['KIA', 'Kiasma', 0.5, 1],
    ['DES', 'Design District', 0.5, 1],
    ['LOY', 'Löyly sauna', 0.5, 1],
    ['ALL', 'Allas Sea Pool', 0.5, 1],
    ['SIB', 'Sibelius Monument', 0.5, 1],
    ['KAU', 'Kauppatori salmon soup', 0.5, 1],
    ['KAM', 'Kamppi Chapel of Silence', 0.5, 1],
    ['NUU', 'Nuuksio', 1, 1],
    ['POR', 'Porvoo', 1, 1],
    ['FIS', 'Fiskars village', 1, 1],
  ],
  southAndWest: [
    ['TUR', 'Turku', 1, 1],
    ['TCA', 'Turku Castle', 0.5, 1],
    ['ARC', 'Archipelago Trail', 1, 1],
    ['ALA', 'Åland Islands', 1, 1],
    ['NAA', 'Naantali Moominworld', 1, 1],
    ['RAU', 'Old Rauma', 1, 1],
    ['TAM', 'Tampere', 1, 1],
    ['PYY', 'Pyynikki tower doughnuts', 0.5, 1],
    ['SAR', 'Särkänniemi', 0.5, 1],
    ['HAM', 'Hämeenlinna Castle', 1, 1],
  ],
  lakeland: [
    ['SAV', 'Savonlinna', 1, 1],
    ['OLA', 'Olavinlinna', 0.5, 1],
    ['OPE', 'Savonlinna Opera Festival', 0.5, 1, 'pm'],
    ['KOL', 'Koli', 1, 1],
    ['LIN', 'Linnansaari seals', 1, 1],
    ['PUN', 'Punkaharju ridge', 1, 1],
    ['KUO', 'Kuopio', 1, 1],
    ['JYV', 'Jyväskylä Aalto buildings', 1, 1],
    ['SMO', 'Smoke sauna', 0.5, 1],
    ['CAB', 'Lakeside summer cottage', 1, 1],
    ['CAN', 'Canoeing the lakes', 1, 1],
    ['ICE', 'Ice swimming', 0.5, 1],
    ['MID', 'Juhannus bonfires', 0.5, 1, 'pm'],
  ],
  lapland: [
    ['ROV', 'Rovaniemi', 1, 2],
    ['SAN', 'Santa Claus Village', 0.5, 1],
    ['ARK', 'Arktikum', 0.5, 2],
    ['ACL', 'Arctic Circle line', 0.5, 2],
    ['HUS', 'Husky safari', 1, 2],
    ['REI', 'Reindeer sleigh', 0.5, 1],
    ['SNO', 'Snowmobile safari', 1, 1],
    ['AUR', 'Northern lights hunt', 0.5, 1, 'pm'],
    ['IGL', 'Glass igloo', 0.5, 1, 'pm'],
    ['LEV', 'Levi', 1, 2],
    ['YLL', 'Ylläs', 1, 1],
    ['PAL', 'Pallas-Yllästunturi', 1, 1],
    ['SAA', 'Saariselkä', 1, 1],
    ['INA', 'Inari', 1, 2],
    ['SII', 'Siida Sámi museum', 0.5, 1],
    ['KEM', 'Kemi icebreaker cruise', 1, 2],
    ['SNC', 'SnowCastle', 0.5, 1],
    ['OUL', 'Oulu', 1, 2],
    ['OBR', 'Oulanka Bear\'s Ring', 1, 1],
    ['RUK', 'Ruka', 1, 1],
    ['BEA', 'Bear watching hide', 1, 2],
    ['MIN', 'Midnight sun', 0.5, 1, 'pm'],
  ],
  transport: [
    ['$VRT', 'VR train', 1, 1],
    ['$SAN', 'Santa Claus Express sleeper', 1, 1],
    ['$FER', 'Archipelago ferry', 0.5, 1],
    ['$TRM', 'Helsinki tram', 0.5, 1],
    ['$DOM', 'Finnair domestic flight', 0.5, 1],
  ],
};

export const links = [
  // Helsinki
  ['HEL', 'SEN'], ['SEN', 'USP'], ['SEN', 'MAR'], ['MAR', 'ESP'], ['ESP', 'DES'], ['MAR', 'KAU'], ['MAR', 'SUO'],
  ['OOD', 'KIA'], ['KIA', 'ATE'], ['ATE', 'SEN'], ['TEM', 'OOD'], ['SIB', 'TEM'], ['LOY', 'DES'], ['ALL', 'MAR'],
  ['KAM', 'OOD'], ['NUU', 'HEL'], ['POR', 'HEL'], ['FIS', 'HEL'],
  // the south and west
  ['TUR', 'TCA'], ['TUR', 'ARC'], ['ARC', 'ALA'], ['TUR', 'NAA'], ['NAA', 'RAU'], ['TAM', 'PYY'], ['TAM', 'SAR'],
  ['TAM', 'HAM'], ['HAM', 'HEL'], ['TUR', 'FIS'],
  // the Lakeland
  ['SAV', 'OLA'], ['OLA', 'OPE'], ['SAV', 'PUN'], ['PUN', 'LIN'], ['KOL', 'KUO'], ['KUO', 'JYV'], ['JYV', 'TAM'],
  ['SMO', 'KUO'], ['CAB', 'SAV'], ['CAN', 'LIN'], ['ICE', 'KUO'], ['MID', 'CAB'], ['SAV', 'HEL'],
  // Lapland
  ['ROV', 'SAN'], ['SAN', 'ACL'], ['ROV', 'ARK'], ['ROV', 'HUS'], ['HUS', 'REI'], ['REI', 'SNO'], ['AUR', 'IGL'],
  ['IGL', 'SAA'], ['LEV', 'YLL'], ['YLL', 'PAL'], ['SAA', 'INA'], ['INA', 'SII'], ['KEM', 'SNC'], ['KEM', 'ROV'],
  ['OUL', 'KEM'], ['RUK', 'OBR'], ['OBR', 'BEA'], ['ROV', 'LEV'], ['ROV', 'SAA'], ['MIN', 'ROV'], ['OUL', 'KUO'],
  ['OUL', 'TAM'],
  // transport
  ['$VRT', 'HEL'], ['$VRT', 'TAM'], ['$VRT', 'TUR'], ['$VRT', 'OUL'], ['$VRT', 'ROV'], ['$VRT', 'KUO'],
  ['$VRT', 'SAV'], ['$SAN', 'HEL'], ['$SAN', 'ROV'], ['$SAN', 'KEM'], ['$FER', 'SUO'], ['$FER', 'ARC'],
  ['$FER', 'ALA'], ['$FER', 'LIN'], ['$TRM', 'SEN'], ['$TRM', 'ESP'], ['$TRM', 'OOD'], ['$TRM', 'TEM'],
  ['$TRM', 'LOY'], ['$DOM', 'HEL'], ['$DOM', 'ROV'], ['$DOM', 'IGL'], ['$DOM', 'LEV'], ['$DOM', 'INA'],
  ['$DOM', 'KUO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
