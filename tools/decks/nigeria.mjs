// Nigeria destination deck (Grand Tour plan). Country deck under Africa. Not balanced yet.
// Lagos (LOS) is the hub; the Lagos–Ibadan train and the highways run north and east, and domestic flights reach Abuja, Kano and Calabar.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'NigeriaDeck',
  title: 'Nigeria',
  tripDays: 8,
  templateFullDays: 5,
  summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.76, 0.0% of games stalled; 1,500 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  lagos: [
    ['LOS', 'Murtala Muhammed Airport', 0.5, 2],
    ['LEK', 'Lekki Conservation Centre', 0.5, 2],
    ['NIK', 'Nike Art Gallery', 0.5, 2],
    ['LKM', 'Lekki Arts and Crafts Market', 0.5, 2],
    ['BAL', 'Balogun Market', 0.5, 2],
    ['FRE', 'Freedom Park', 0.5, 2],
    ['TBS', 'Tafawa Balewa Square', 0.5, 2],
    ['NAT', 'National Museum, Onikan', 0.5, 2],
    ['SHR', 'New Afrika Shrine', 0.5, 1, 'pm'],
    ['TAR', 'Tarkwa Bay', 0.5, 2],
    ['ELE', 'Elegushi Beach', 0.5, 2],
    ['VIC', 'Victoria Island nightlife', 0.5, 1, 'pm'],
    ['JOL', 'Jollof and suya', 0.5, 2],
    ['KAL', 'Kalakuta Museum', 0.5, 2],
    ['BAD', 'Badagry slave route', 1, 2],
    ['OMU', 'Omu Resort', 1, 2],
  ],
  southwest: [
    ['ABK', 'Abeokuta', 1, 2],
    ['OLU', 'Olumo Rock', 0.5, 1],
    ['ADI', 'Adire dyeing', 0.5, 2],
    ['IBA', 'Ibadan', 1, 2],
    ['OSO', 'Osun-Osogbo Sacred Grove', 1, 2],
    ['OSF', 'Osun festival', 1, 1],
    ['IFE', 'Ile-Ife', 1, 2],
    ['ERI', 'Erin-Ijesha waterfall', 1, 2],
    ['IKO', 'Ikogosi warm springs', 1, 2],
    ['IDA', 'Idanre Hills', 1, 2],
    ['OYO', 'Old Oyo park', 1, 1],
  ],
  south: [
    ['BEN', 'Benin City', 1, 2],
    ['BRZ', 'Bronze casters\' street', 0.5, 2],
    ['OBA', 'Oba\'s Palace', 0.5, 2],
    ['CAL', 'Calabar', 1, 2],
    ['CAR', 'Calabar Carnival', 1, 2],
    ['DRL', 'Drill Ranch', 1, 2],
    ['AFI', 'Afi Mountain canopy walk', 1, 2],
    ['OBU', 'Obudu Mountain Resort', 1, 2],
    ['CRO', 'Cross River National Park', 1, 2],
    ['PHC', 'Port Harcourt', 1, 2],
    ['OGB', 'Ogbunike Caves', 1, 2],
    ['AWH', 'Awhum waterfall', 1, 2],
    ['IGB', 'Igbo-Ukwu', 0.5, 2],
  ],
  abujaAndTheMiddleBelt: [
    ['ABV', 'Abuja', 1, 2],
    ['ASO', 'Aso Rock', 0.5, 1],
    ['NMS', 'National Mosque', 0.5, 1],
    ['MIL', 'Millennium Park', 0.5, 1],
    ['ZUM', 'Zuma Rock', 0.5, 1],
    ['JOS', 'Jos Plateau', 1, 2],
    ['NOK', 'Nok terracottas', 0.5, 1],
    ['RIY', 'Riyom rocks', 1, 1],
    ['GUR', 'Gurara Falls', 1, 1],
    ['FAR', 'Farin Ruwa Falls', 1, 1],
  ],
  north: [
    ['KAN', 'Kano', 1, 2],
    ['KUR', 'Kurmi Market', 0.5, 1],
    ['DYE', 'Kofar Mata dye pits', 0.5, 1],
    ['EMR', 'Emir\'s Palace', 0.5, 1],
    ['DUR', 'Durbar festival', 1, 1],
    ['ZAR', 'Zaria', 1, 1],
    ['YAN', 'Yankari', 1, 1],
    ['WIK', 'Wikki warm springs', 0.5, 1],
    ['SUK', 'Sukur cultural landscape', 1, 1],
    ['GAS', 'Gashaka-Gumti', 1, 1],
  ],
  transport: [
    ['$DAN', 'Danfo bus', 0.5, 1],
    ['$OKA', 'Okada', 0.5, 1],
    ['$KEK', 'Keke napep', 0.5, 1],
    ['$TRN', 'Lagos–Ibadan train', 1, 1],
    ['$FLA', 'Flight Lagos–Abuja', 0.5, 1],
    ['$FAK', 'Flight Abuja–Kano', 0.5, 1],
    ['$FLC', 'Flight Lagos–Calabar', 0.5, 1],
  ],
};

export const links = [
  // Lagos
  ['LOS', 'SHR'], ['SHR', 'KAL'], ['BAL', 'TBS'], ['TBS', 'FRE'], ['FRE', 'NAT'], ['NAT', 'BAL'], ['TBS', 'VIC'],
  ['VIC', 'NIK'], ['NIK', 'LEK'], ['LEK', 'LKM'], ['LKM', 'ELE'], ['ELE', 'VIC'], ['TAR', 'VIC'], ['JOL', 'VIC'],
  ['LOS', 'BAD'], ['BAD', 'OMU'],
  // the southwest
  ['LOS', 'ABK'], ['ABK', 'OLU'], ['ABK', 'ADI'], ['ABK', 'IBA'], ['IBA', 'OYO'], ['IBA', 'OSO'], ['OSO', 'OSF'],
  ['OSO', 'IFE'], ['IFE', 'ERI'], ['ERI', 'IKO'], ['IKO', 'IDA'], ['IDA', 'BEN'],
  // the south
  ['BEN', 'BRZ'], ['BEN', 'OBA'], ['BEN', 'OGB'], ['OGB', 'AWH'], ['AWH', 'IGB'], ['OGB', 'PHC'], ['PHC', 'CAL'],
  ['CAL', 'CAR'], ['CAL', 'DRL'], ['DRL', 'AFI'], ['AFI', 'OBU'], ['OBU', 'CRO'], ['CRO', 'CAL'],
  // Abuja and the Middle Belt
  ['ABV', 'ASO'], ['ASO', 'NMS'], ['NMS', 'MIL'], ['ABV', 'ZUM'], ['ZUM', 'GUR'], ['ABV', 'JOS'], ['JOS', 'NOK'],
  ['JOS', 'RIY'], ['RIY', 'FAR'], ['AWH', 'ABV'],
  // the north
  ['KAN', 'KUR'], ['KUR', 'DYE'], ['DYE', 'EMR'], ['EMR', 'DUR'], ['KAN', 'ZAR'], ['ZAR', 'ABV'], ['JOS', 'YAN'],
  ['YAN', 'WIK'], ['YAN', 'SUK'], ['SUK', 'GAS'],
  // transport
  ['$DAN', 'LOS'], ['$DAN', 'BAL'], ['$DAN', 'TBS'], ['$DAN', 'VIC'], ['$OKA', 'LEK'], ['$OKA', 'BAL'],
  ['$OKA', 'IBA'], ['$OKA', 'OSO'], ['$KEK', 'KAN'], ['$KEK', 'ABV'], ['$KEK', 'BEN'], ['$KEK', 'CAL'],
  ['$TRN', 'LOS'], ['$TRN', 'IBA'], 
  // retune: transport lines and new links
  ['$FLA', 'LOS'], ['$FLA', 'ABV'], ['$FAK', 'ABV'], ['$FAK', 'KAN'], ['$FLC', 'LOS'], ['$FLC', 'CAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
