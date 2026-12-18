// Lagos destination deck (Grand Tour plan). City deck under Nigeria. Not balanced yet.
// Day trips leave from Murtala Muhammed Airport (LOS), the Ojota park for the north or the Mile 2 park for Badagry.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LagosDeck',
  title: 'Lagos',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 5.0 (2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  lagosIsland: [
    ['NAT', 'National Museum Lagos', 0.5, 2],
    ['TBS', 'Tafawa Balewa Square', 0.5, 3],
    ['FRE', 'Freedom Park', 0.5, 2, 'pm'],
    ['BAL', 'Balogun Market', 0.5, 3],
    ['CMS', 'Cathedral Church of Christ', 0.5, 2],
    ['BRA', 'Brazilian Quarter', 0.5, 2],
    ['IGA', 'Iga Idunganran palace', 0.5, 2],
    ['JAN', 'Jankara market', 0.5, 2],
    ['CHU', 'Christ Church spire', 0.5, 2],
  ],
  ikoyiAndVictoriaIsland: [
    ['NIK', 'Nike Art Gallery', 0.5, 3],
    ['TER', 'Terra Kulture', 0.5, 3],
    ['LEK', 'Lekki Conservation Centre canopy walk', 0.5, 2, 'am'],
    ['LKB', 'Lekki-Ikoyi Link Bridge', 0.5, 2, 'pm'],
    ['EKO', 'Eko Atlantic', 0.5, 3],
    ['BAR', 'Bar Beach', 0.5, 3],
    ['ART', 'Art Twenty One', 0.5, 3],
    ['ROO', 'Rooftop lounge', 0.5, 2, 'pm'],
    ['CLU', 'Afrobeats club night', 0.5, 2, 'pm'],
    ['SHR', 'New Afrika Shrine', 0.5, 2, 'pm'],
    ['FEL', 'Kalakuta Museum, Fela\'s house', 0.5, 3],
    ['LAA', 'Lekki Arts and Crafts Market', 0.5, 3],
    ['JOL', 'Jollof rice', 0.5, 3],
    ['SUY', 'Suya at night', 0.5, 2, 'pm'],
    ['PEP', 'Pepper soup', 0.5, 3],
  ],
  mainland: [
    ['YAB', 'Yaba tech hub', 0.5, 2],
    ['UNI', 'University of Lagos lagoon front', 0.5, 2],
    ['MAK', 'Makoko floating community', 0.5, 2],
    ['OSH', 'Oshodi market', 0.5, 3],
    ['NTH', 'National Theatre', 0.5, 2],
    ['COM', 'Computer Village', 0.5, 3],
    ['SUR', 'Surulere stadium football', 0.5, 2, 'pm'],
  ],
  beaches: [
    ['TAR', 'Tarkwa Bay', 0.5, 2],
    ['LBR', 'Lekki beaches', 0.5, 2],
    ['ILA', 'Ilashe beach', 1, 2],
    ['LAC', 'La Campagne Tropicana', 1, 2],
    ['ELE', 'Elegushi beach', 0.5, 2, 'pm'],
    ['ALP', 'Alpha beach', 0.5, 2],
  ],
  festivals: [
    ['EYO', 'Eyo festival', 0.5, 2],
    ['FES', 'Felabration', 0.5, 2, 'pm'],
    ['DET', 'Detty December', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['BAD', 'Badagry slave route', 1, 3],
    ['PON', 'Point of No Return', 0.5, 3],
    ['ABE', 'Abeokuta\'s Olumo Rock', 1, 3],
    ['OSU', 'Osun-Osogbo Sacred Grove', 1, 3],
    ['IFE', 'Ile-Ife', 1, 3],
    ['IDA', 'Idanre Hills', 1, 3],
    ['ERI', 'Erin Ijesha waterfall', 1, 3],
    ['IBA', 'Ibadan', 1, 3],
    ['OMO', 'Omo Forest', 1, 3],
    ['LOS', 'Murtala Muhammed Airport', 0.5, 3],
  ],
  transport: [
    ['$DAN', 'Danfo bus', 0.5, 2],
    ['$FER', 'Lagos ferry', 0.5, 2],
    ['$OKA', 'Okada motorbike', 0.5, 2],
    ['$BRT', 'BRT bus', 0.5, 2],
    ['$RAI', 'Blue Line rail', 0.5, 2],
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
  ['$DAN', 'OSH'], ['$DAN', 'YAB'], ['$DAN', 'SUR'], ['$DAN', 'BAL'], ['$DAN', 'COM'], ['$FER', 'BAL'],
  ['$FER', 'TAR'], ['$FER', 'ILA'], ['$FER', 'MAK'], ['$FER', 'LKB'], ['$OKA', 'YAB'], ['$OKA', 'COM'],
  ['$OKA', 'LEK'], ['$OKA', 'NIK'], ['$BRT', 'TBS'], ['$BRT', 'OSH'], ['$BRT', 'SUR'], ['$RAI', 'NTH'],
  ['$RAI', 'BAL'], ['$RAI', 'BAD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
