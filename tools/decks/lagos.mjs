// Lagos destination deck (Grand Tour plan). City deck under Nigeria. Not balanced yet.
// Day trips leave from Murtala Muhammed Airport (LOS), the Ojota park for the north or the Mile 2 park for Badagry.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LagosDeck',
  title: 'Lagos',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.1 (mean 0.82, 0.4% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  lagosIsland: [
    ['NAT', 'National Museum Lagos', 0.5, 2],
    ['TBS', 'Tafawa Balewa Square', 0.5, 2],
    ['FRE', 'Freedom Park', 0.5, 1, 'pm'],
    ['BAL', 'Balogun Market', 0.5, 2],
    ['CMS', 'Cathedral Church of Christ', 0.5, 2],
    ['BRA', 'Brazilian Quarter', 0.5, 2],
    ['IGA', 'Iga Idunganran palace', 0.5, 2],
    ['JAN', 'Jankara market', 0.5, 2],
    ['CHU', 'Christ Church spire', 0.5, 2],
    ['OKO', 'Oko Baba sawmill', 0.5, 2],
    ['STE', 'Idumota market', 0.5, 2],
  ],
  ikoyiAndVictoriaIsland: [
    ['NIK', 'Nike Art Gallery', 0.5, 2],
    ['TER', 'Terra Kulture', 0.5, 2],
    ['LEK', 'Lekki Conservation Centre canopy walk', 0.5, 1, 'am'],
    ['LKB', 'Lekki-Ikoyi Link Bridge', 0.5, 1, 'pm'],
    ['EKO', 'Eko Atlantic', 0.5, 2],
    ['BAR', 'Bar Beach', 0.5, 2],
    ['ART', 'Art Twenty One', 0.5, 2],
    ['ROO', 'Rooftop lounge', 0.5, 1, 'pm'],
    ['CLU', 'Afrobeats club night', 0.5, 1, 'pm'],
    ['SHR', 'New Afrika Shrine', 0.5, 1, 'pm'],
    ['FEL', 'Kalakuta Museum, Fela\'s house', 0.5, 2],
    ['LAA', 'Lekki Arts and Crafts Market', 0.5, 2],
    ['JOL', 'Jollof rice', 0.5, 2],
    ['SUY', 'Suya at night', 0.5, 1, 'pm'],
    ['PEP', 'Pepper soup', 0.5, 2],
    ['IKP', 'Ikoyi Park', 0.5, 2],
    ['JAZ', 'Jazzhole record shop', 0.5, 2],
  ],
  mainland: [
    ['YAB', 'Yaba tech hub', 0.5, 2],
    ['UNI', 'University of Lagos lagoon front', 0.5, 1],
    ['MAK', 'Makoko floating community', 0.5, 2],
    ['OSH', 'Oshodi market', 0.5, 2],
    ['NTH', 'National Theatre', 0.5, 2],
    ['COM', 'Computer Village', 0.5, 2],
    ['SUR', 'Surulere stadium football', 0.5, 1, 'pm'],
    ['IKJ', 'Ikeja City Mall', 0.5, 2],
    ['ALA', 'Alaba market', 0.5, 2],
    ['OJU', 'Ojuelegba', 0.5, 2],
  ],
  beaches: [
    ['TAR', 'Tarkwa Bay', 0.5, 1],
    ['LBR', 'Lekki beaches', 0.5, 1],
    ['ILA', 'Ilashe beach', 1, 1],
    ['LAC', 'La Campagne Tropicana', 1, 1],
    ['ELE', 'Elegushi beach', 0.5, 1, 'pm'],
    ['ALP', 'Alpha beach', 0.5, 1],
    ['ATL', 'Atlantic coast at Eleko', 0.5, 1],
  ],
  festivals: [
    ['EYO', 'Eyo festival', 0.5, 1],
    ['FES', 'Felabration', 0.5, 1, 'pm'],
    ['DET', 'Detty December', 0.5, 1, 'pm'],
  ],
  dayTrips: [
    ['BAD', 'Badagry slave route', 1, 1],
    ['PON', 'Point of No Return', 0.5, 1],
    ['ABE', 'Abeokuta\'s Olumo Rock', 1, 2],
    ['OSU', 'Osun-Osogbo Sacred Grove', 1, 1],
    ['IFE', 'Ile-Ife', 1, 1],
    ['IDA', 'Idanre Hills', 1, 1],
    ['ERI', 'Erin Ijesha waterfall', 1, 1],
    ['IBA', 'Ibadan', 1, 2],
    ['OMO', 'Omo Forest', 1, 1],
    ['LOS', 'Murtala Muhammed Airport', 0.5, 2],
    ['EPE', 'Epe and the lagoon', 1, 1],
  ],
  transport: [
    ['$DAN', 'Danfo minibus', 0.5, 1],
    ['$BRT', 'BRT bus', 0.5, 2],
    ['$LKB', 'Lekki-Epe bus', 0.5, 2],
    ['$OKA', 'Okada motorbike', 0.5, 2],
    ['$KEK', 'Keke Napep', 0.5, 2],
    ['$FER', 'Lagoon ferry', 0.5, 1],
    ['$BOA', 'Beach boat', 0.5, 1],
    ['$BLU', 'Blue Line rail', 0.5, 1],
    ['$RED', 'Red Line rail', 0.5, 1],
    ['$BAD', 'Bus to Badagry', 0.5, 1],
    ['$IBX', 'Train to Ibadan', 0.5, 1],
    ['$SWB', 'Bus to the South-West', 0.5, 1],
  ],
};

export const links = [
  // Lagos Island
  ['NAT', 'TBS'], ['TBS', 'FRE'], ['FRE', 'CMS'], ['CMS', 'BAL'], ['BAL', 'JAN'], ['BAL', 'BRA'], ['BRA', 'IGA'],
  ['IGA', 'JAN'], ['CHU', 'CMS'],
  // Ikoyi and Victoria Island
  ['NIK', 'LEK'], ['LEK', 'LKB'], ['LKB', 'TER'], ['TER', 'ART'], ['ART', 'EKO'], ['EKO', 'BAR'], ['ROO', 'ART'],
  ['CLU', 'ROO'], ['LAA', 'LEK'], ['JOL', 'TER'], ['SUY', 'BAR'], ['PEP', 'LKB'], ['TBS', 'TER'],
  // the mainland
  ['SHR', 'FEL'], ['FEL', 'COM'], ['COM', 'OSH'], ['OSH', 'LOS'], ['NTH', 'SUR'], ['SUR', 'YAB'], ['YAB', 'UNI'],
  ['UNI', 'MAK'], ['MAK', 'NTH'], ['NTH', 'BAL'],
  // the beaches
  ['BAR', 'ELE'], ['ELE', 'LBR'], ['LBR', 'ALP'], ['ALP', 'LAC'], ['TAR', 'EKO'], ['ILA', 'LAC'],
  // festivals
  ['EYO', 'TBS'], ['FES', 'SHR'], ['DET', 'CLU'],
  // day trips
  ['LOS', 'ABE'], ['ABE', 'IBA'], ['IBA', 'OSU'], ['OSU', 'IFE'], ['IFE', 'ERI'], ['IFE', 'IDA'], ['IBA', 'OMO'],
  ['BAD', 'PON'], ['MAK', 'BAD'],
  // transport
  // retune: transport lines and new links
  ['$DAN', 'mainland'], ['$DAN', 'OSH'], ['$DAN', 'IKJ'], ['$BRT', 'lagosIsland'], ['$BRT', 'YAB'], ['$BRT', 'OJU'], ['$BRT', 'IKJ'],
  ['$BRT', 'OSH'], ['$LKB', 'ikoyiAndVictoriaIsland'], ['$LKB', 'LBR'], ['$LKB', 'ELE'], ['$LKB', 'ATL'], ['$LKB', 'LAC'], ['$OKA', 'ikoyiAndVictoriaIsland'],
  ['$OKA', 'LKB'], ['$KEK', 'lagosIsland'], ['$KEK', 'STE'], ['$KEK', 'BAL'], ['$KEK', 'JAN'], ['$FER', 'BAL'], ['$FER', 'OKO'],
  ['$FER', 'MAK'], ['$FER', 'LKB'], ['$FER', 'IKP'], ['$BOA', 'TBS'], ['$BOA', 'TAR'], ['$BOA', 'ILA'], ['$BLU', 'NTH'],
  ['$BLU', 'TBS'], ['$BLU', 'ALA'], ['$RED', 'YAB'], ['$RED', 'IKJ'], ['$RED', 'OSH'], ['$BAD', 'ALA'], ['$BAD', 'BAD'],
  ['$BAD', 'PON'], ['$IBX', 'IKJ'], ['$IBX', 'IBA'], ['$IBX', 'ABE'], ['$SWB', 'IKJ'],
  ['$SWB', 'OSU'], ['$SWB', 'IFE'], ['$SWB', 'IDA'], ['$SWB', 'ERI'], ['$SWB', 'OMO'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['EPE', 'BAD'], ['EPE', 'PON'], ['EPE', 'ABE'], ['EPE', 'OSU'], ['EPE', 'IFE'], ['EPE', 'IDA'], ['EPE', 'ERI'], ['EPE', 'IBA'],
  ['EPE', 'OMO'], ['BAD', 'IFE'], ['BAD', 'IDA'], ['BAD', 'ERI'], ['BAD', 'OSU'], ['BAD', 'OMO'], ['PON', 'IFE'], ['PON', 'IDA'],
  ['PON', 'ERI'], ['PON', 'OSU'], ['PON', 'OMO'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
