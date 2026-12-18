// Finland destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Helsinki (HEL) is the hub; VR trains run north to Tampere, Oulu and Rovaniemi, and the Santa Claus Express sleeps the night to Lapland.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'FinlandDeck',
  title: 'Finland',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  helsinki: [
    ['HEL', 'Helsinki-Vantaa Airport', 0.5, 2],
    ['SEN', 'Senate Square', 0.5, 2],
    ['USP', 'Uspenski Cathedral', 0.5, 2],
    ['TEM', 'Temppeliaukio rock church', 0.5, 2],
    ['SUO', 'Suomenlinna', 1, 2],
    ['MAR', 'Market Square and Old Market Hall', 0.5, 2],
    ['ESP', 'Esplanadi', 0.5, 2],
    ['OOD', 'Oodi library', 0.5, 2],
    ['ATE', 'Ateneum', 0.5, 2],
    ['KIA', 'Kiasma', 0.5, 2],
    ['DES', 'Design District', 0.5, 2],
    ['LOY', 'Löyly sauna', 0.5, 2],
    ['ALL', 'Allas Sea Pool', 0.5, 2],
    ['SIB', 'Sibelius Monument', 0.5, 2],
    ['KAU', 'Kauppatori salmon soup', 0.5, 2],
    ['KAM', 'Kamppi Chapel of Silence', 0.5, 2],
    ['NUU', 'Nuuksio', 1, 2],
    ['POR', 'Porvoo', 1, 2],
    ['FIS', 'Fiskars village', 1, 2],
  ],
  southAndWest: [
    ['TUR', 'Turku', 1, 2],
    ['TCA', 'Turku Castle', 0.5, 2],
    ['ARC', 'Archipelago Trail', 1, 2],
    ['ALA', 'Åland Islands', 1, 2],
    ['NAA', 'Naantali Moominworld', 1, 2],
    ['RAU', 'Old Rauma', 1, 2],
    ['TAM', 'Tampere', 1, 2],
    ['PYY', 'Pyynikki tower doughnuts', 0.5, 2],
    ['SAR', 'Särkänniemi', 0.5, 2],
    ['HAM', 'Hämeenlinna Castle', 1, 2],
  ],
  lakeland: [
    ['SAV', 'Savonlinna', 1, 2],
    ['OLA', 'Olavinlinna', 0.5, 2],
    ['OPE', 'Savonlinna Opera Festival', 0.5, 2, 'pm'],
    ['KOL', 'Koli', 1, 2],
    ['LIN', 'Linnansaari seals', 1, 2],
    ['PUN', 'Punkaharju ridge', 1, 2],
    ['KUO', 'Kuopio', 1, 2],
    ['JYV', 'Jyväskylä Aalto buildings', 1, 2],
    ['SMO', 'Smoke sauna', 0.5, 2],
    ['CAB', 'Lakeside summer cottage', 1, 2],
    ['CAN', 'Canoeing the lakes', 1, 2],
    ['ICE', 'Ice swimming', 0.5, 2],
    ['MID', 'Juhannus bonfires', 0.5, 2, 'pm'],
  ],
  lapland: [
    ['ROV', 'Rovaniemi', 1, 2],
    ['SAN', 'Santa Claus Village', 0.5, 2],
    ['ARK', 'Arktikum', 0.5, 2],
    ['ACL', 'Arctic Circle line', 0.5, 2],
    ['HUS', 'Husky safari', 1, 2],
    ['REI', 'Reindeer sleigh', 0.5, 2],
    ['SNO', 'Snowmobile safari', 1, 2],
    ['AUR', 'Northern lights hunt', 0.5, 2, 'pm'],
    ['IGL', 'Glass igloo', 0.5, 2, 'pm'],
    ['LEV', 'Levi', 1, 2],
    ['YLL', 'Ylläs', 1, 2],
    ['PAL', 'Pallas-Yllästunturi', 1, 2],
    ['SAA', 'Saariselkä', 1, 2],
    ['INA', 'Inari', 1, 2],
    ['SII', 'Siida Sámi museum', 0.5, 2],
    ['KEM', 'Kemi icebreaker cruise', 1, 2],
    ['SNC', 'SnowCastle', 0.5, 2],
    ['OUL', 'Oulu', 1, 2],
    ['OBR', 'Oulanka Bear\'s Ring', 1, 2],
    ['RUK', 'Ruka', 1, 2],
    ['BEA', 'Bear watching hide', 1, 2],
    ['MIN', 'Midnight sun', 0.5, 2, 'pm'],
  ],
  transport: [
    ['$VRT', 'VR train', 1, 2],
    ['$SAN', 'Santa Claus Express sleeper', 1, 2],
    ['$FER', 'Archipelago ferry', 0.5, 2],
    ['$TRM', 'Helsinki tram', 0.5, 2],
    ['$DOM', 'Finnair domestic flight', 0.5, 2],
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
