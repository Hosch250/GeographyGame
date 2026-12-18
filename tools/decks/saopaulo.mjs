// São Paulo destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the Tietê and Barra Funda bus terminals, Luz station for the CPTM, or Guarulhos (GRU).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SaopauloDeck',
  title: 'São Paulo',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'not balanced yet',
};

export const areas = {
  centro: [
    ['SEC', 'Sé Cathedral', 0.5, 2],
    ['MER', 'Mercadão and the mortadella sandwich', 0.5, 2, 'am'],
    ['PAT', 'Pátio do Colégio', 0.5, 2],
    ['TMU', 'Theatro Municipal', 0.5, 2, 'pm'],
    ['EDI', 'Edifício Itália rooftop', 0.5, 2, 'pm'],
    ['COP', 'Copan Building', 0.5, 2],
    ['SBB', 'São Bento Monastery Mass', 0.5, 2, 'am'],
    ['FAR', 'Farol Santander view', 0.5, 2],
    ['PIN', 'Pinacoteca', 0.5, 2],
    ['LUZ', 'Luz Station and the Portuguese Language Museum', 0.5, 2],
    ['BEC', '25 de Março street market', 0.5, 2],
  ],
  paulista: [
    ['PAU', 'Avenida Paulista', 0.5, 2],
    ['MAS', 'MASP', 0.5, 2],
    ['PSU', 'Paulista on a car-free Sunday', 0.5, 2, 'am'],
    ['IMS', 'Instituto Moreira Salles', 0.5, 2],
    ['JAP', 'Japan House', 0.5, 2],
    ['TRI', 'Trianon Park', 0.5, 2],
  ],
  liberdadeAndBixiga: [
    ['LIB', 'Liberdade Japanese quarter', 0.5, 2],
    ['LFF', 'Liberdade Sunday fair', 0.5, 2, 'am'],
    ['BIX', 'Bixiga cantinas', 0.5, 2, 'pm'],
  ],
  pinheirosAndVilaMadalena: [
    ['BAT', 'Beco do Batman', 0.5, 2],
    ['VIL', 'Vila Madalena bars', 0.5, 2, 'pm'],
    ['PFS', 'Pinheiros food scene', 0.5, 2, 'pm'],
    ['INS', 'Instituto Tomie Ohtake', 0.5, 2],
    ['BEN', 'Benedito Calixto antiques fair', 0.5, 2, 'am'],
  ],
  parks: [
    ['IBI', 'Ibirapuera Park', 0.5, 2],
    ['MAM', 'MAM and the Oca', 0.5, 2],
    ['AFR', 'Afro Brasil Museum', 0.5, 2],
    ['BOT', 'Botanical Garden', 0.5, 2],
    ['VLA', 'Villa-Lobos Park', 0.5, 2],
  ],
  foodAndNights: [
    ['PIZ', 'São Paulo pizza', 0.5, 2, 'pm'],
    ['FEI', 'Feijoada Saturday', 0.5, 2],
    ['TAS', 'Tasting menu at D.O.M.', 0.5, 2, 'pm'],
    ['SAM', 'Samba in Vila Madalena', 0.5, 2, 'pm'],
    ['FUT', 'Corinthians or Palmeiras match', 0.5, 2, 'pm'],
    ['FTM', 'Football Museum', 0.5, 2],
    ['ITA', 'Itaú Cultural', 0.5, 2],
  ],
  furtherOut: [
    ['ZOO', 'Zoo and Zoo Safari', 0.5, 2],
    ['BUT', 'Butantan snake institute', 0.5, 2],
    ['EMB', 'Embu das Artes', 0.5, 2],
    ['INT', 'Interlagos circuit', 0.5, 2],
  ],
  dayTrips: [
    ['SAN', 'Santos and the coffee museum', 1, 2],
    ['GUA', 'Guarujá', 1, 2],
    ['UBA', 'Ubatuba', 1, 2],
    ['ILH', 'Ilhabela', 1, 2],
    ['CAM', 'Campos do Jordão', 1, 2],
    ['HOL', 'Holambra flowers', 1, 2],
    ['BRO', 'Brotas rafting', 1, 2],
    ['GRU', 'Guarulhos Airport', 0.5, 2],
  ],
  transport: [
    ['$MET', 'São Paulo Metro', 0.5, 2],
    ['$HEL', 'Helicopter taxi', 0.5, 2],
    ['$BUS', 'Coach', 0.5, 2],
    ['$CPT', 'CPTM train', 0.5, 2],
  ],
};

export const links = [
  // the centre
  ['SEC', 'PAT'], ['PAT', 'BEC'], ['BEC', 'MER'], ['MER', 'SBB'], ['SBB', 'FAR'], ['FAR', 'SEC'], ['TMU', 'EDI'],
  ['EDI', 'COP'], ['TMU', 'SBB'], ['LUZ', 'PIN'], ['PIN', 'MER'],
  // Paulista
  ['PAU', 'MAS'], ['MAS', 'TRI'], ['TRI', 'PSU'], ['PSU', 'PAU'], ['PAU', 'IMS'], ['PAU', 'JAP'], ['ITA', 'PAU'],
  // Liberdade and Bixiga
  ['SEC', 'LIB'], ['LIB', 'LFF'], ['LIB', 'BIX'], ['BIX', 'PAU'],
  // Pinheiros and Vila Madalena
  ['BAT', 'VIL'], ['VIL', 'PFS'], ['PFS', 'INS'], ['INS', 'BEN'], ['BEN', 'BAT'], ['JAP', 'PFS'],
  // the parks
  ['IBI', 'MAM'], ['IBI', 'AFR'], ['IBI', 'PAU'], ['VLA', 'INS'], ['BOT', 'ZOO'],
  // food and nights
  ['PIZ', 'BIX'], ['FEI', 'VIL'], ['TAS', 'JAP'], ['SAM', 'VIL'], ['FUT', 'FTM'], ['FTM', 'PAU'],
  // further out
  ['ZOO', 'IBI'], ['BUT', 'VLA'], ['EMB', 'BUT'], ['INT', 'IBI'],
  // day trips
  ['LUZ', 'GRU'], ['GRU', 'CAM'], ['CAM', 'HOL'], ['HOL', 'BRO'], ['INT', 'SAN'], ['SAN', 'GUA'], ['GUA', 'UBA'],
  ['UBA', 'ILH'],
  // transport
  ['$MET', 'SEC'], ['$MET', 'LUZ'], ['$MET', 'PAU'], ['$MET', 'LIB'], ['$MET', 'PFS'], ['$MET', 'BIX'],
  ['$HEL', 'GRU'], ['$HEL', 'PAU'], ['$HEL', 'ILH'], ['$BUS', 'LUZ'], ['$BUS', 'SAN'], ['$BUS', 'UBA'],
  ['$BUS', 'CAM'], ['$BUS', 'EMB'], ['$CPT', 'LUZ'], ['$CPT', 'GRU'], ['$CPT', 'PFS'], ['$CPT', 'HOL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
