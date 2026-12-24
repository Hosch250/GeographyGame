// São Paulo destination deck (Grand Tour plan). City deck under Brazil. Not balanced yet.
// Day trips leave from the Tietê and Barra Funda bus terminals, Luz station for the CPTM, or Guarulhos (GRU).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'SaopauloDeck',
  title: 'São Paulo',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.0 (mean 1.02, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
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
    ['MRT', 'Martinelli Building', 0.5, 2],
    ['SSP', 'Sala São Paulo', 0.5, 2],
    ['GDR', 'Galeria do Rock', 0.5, 2],
    ['REP', 'Praça da República fair', 0.5, 2],
    ['TIE', 'Tietê bus terminal', 0.5, 2],
    ['BFU', 'Barra Funda terminal', 0.5, 2],
  ],
  paulista: [
    ['PAU', 'Avenida Paulista', 0.5, 2],
    ['MAS', 'MASP', 0.5, 2],
    ['PSU', 'Paulista on a car-free Sunday', 0.5, 2, 'am'],
    ['IMS', 'Instituto Moreira Salles', 0.5, 2],
    ['JAP', 'Japan House', 0.5, 2],
    ['TRI', 'Trianon Park', 0.5, 2],
    ['CNL', 'Conjunto Nacional bookshop', 0.5, 2],
    ['CRS', 'Casa das Rosas', 0.5, 2],
    ['AUG', 'Rua Augusta bars', 0.5, 2],
    ['OSC', 'Rua Oscar Freire', 0.5, 2],
  ],
  liberdadeAndBixiga: [
    ['LIB', 'Liberdade Japanese quarter', 0.5, 2],
    ['LFF', 'Liberdade Sunday fair', 0.5, 1, 'am'],
    ['BIX', 'Bixiga cantinas', 0.5, 1, 'pm'],
    ['JAB', 'Jabaquara bus terminal', 0.5, 2],
  ],
  pinheirosAndVilaMadalena: [
    ['BAT', 'Beco do Batman', 0.5, 2],
    ['VIL', 'Vila Madalena bars', 0.5, 1, 'pm'],
    ['PFS', 'Pinheiros food scene', 0.5, 2, 'pm'],
    ['INS', 'Instituto Tomie Ohtake', 0.5, 2],
    ['BEN', 'Benedito Calixto antiques fair', 0.5, 1, 'am'],
    ['CBR', 'Pinheiros craft beer', 0.5, 2],
    ['AGB', 'Parque da Água Branca', 0.5, 2],
  ],
  parks: [
    ['IBI', 'Ibirapuera Park', 0.5, 2],
    ['MAM', 'MAM and the Oca', 0.5, 2],
    ['AFR', 'Afro Brasil Museum', 0.5, 2],
    ['BOT', 'Botanical Garden', 0.5, 2],
    ['VLA', 'Villa-Lobos Park', 0.5, 2],
  ],
  foodAndNights: [
    ['PIZ', 'São Paulo pizza', 0.5, 1, 'pm'],
    ['FEI', 'Feijoada Saturday', 0.5, 2],
    ['TAS', 'Tasting menu at D.O.M.', 0.5, 1, 'pm'],
    ['SAM', 'Samba in Vila Madalena', 0.5, 1, 'pm'],
    ['FUT', 'Corinthians or Palmeiras match', 0.5, 1, 'pm'],
    ['FTM', 'Football Museum', 0.5, 2],
    ['ITA', 'Itaú Cultural', 0.5, 2],
  ],
  furtherOut: [
    ['ZOO', 'Zoo and Zoo Safari', 0.5, 2],
    ['BUT', 'Butantan snake institute', 0.5, 2],
    ['EMB', 'Embu das Artes', 0.5, 1],
    ['INT', 'Interlagos circuit', 0.5, 2],
    ['IPI', 'Ipiranga Museum', 0.5, 2],
  ],
  dayTrips: [
    ['SAN', 'Santos and the coffee museum', 1, 2],
    ['GUA', 'Guarujá', 1, 1],
    ['UBA', 'Ubatuba', 1, 1],
    ['ILH', 'Ilhabela', 1, 1],
    ['CAM', 'Campos do Jordão', 1, 1],
    ['HOL', 'Holambra flowers', 1, 1],
    ['BRO', 'Brotas rafting', 1, 1],
    ['GRU', 'Guarulhos Airport', 0.5, 2],
  ],
  coast: [
    ['GON', 'Gonzaga beach, Santos', 0.5, 2],
    ['SSB', 'São Sebastião ferry', 0.5, 2],
  ],
  interior: [
    ['CPS', 'Campinas Mercadão', 0.5, 1],
  ],
  paranapiacaba: [
    ['PNP', 'Paranapiacaba', 1, 1],
  ],
  aparecida: [
    ['APA', 'Aparecida basilica', 1, 1],
  ],
  paraty: [
    ['PRT', 'Paraty', 1, 1],
  ],
  transport: [
    ['$L1', 'Metro Line 1', 0.5, 2],
    ['$L2', 'Metro Line 2', 0.5, 2],
    ['$L3', 'Metro Line 3', 0.5, 2],
    ['$L4', 'Metro Line 4', 0.5, 2],
    ['$IBI', 'Bus to Ibirapuera', 0.5, 2],
    ['$C9', 'CPTM Line 9', 0.5, 1],
    ['$C13', 'Airport train', 0.5, 1],
    ['$EMB', 'Bus to Embu das Artes', 0.5, 1],
    ['$IPI', 'Bus to Ipiranga', 0.5, 2],
    ['$SAN', 'Bus to Santos', 0.5, 1],
    ['$GJB', 'Bus to Guarujá', 0.5, 1],
    ['$UBA', 'Bus up the north coast', 0.5, 1],
    ['$ILB', 'Bus to São Sebastião', 0.5, 1],
    ['$CAM', 'Bus to Campos do Jordão', 0.5, 1],
    ['$HOL', 'Bus to Holambra', 0.5, 1],
    ['$BRO', 'Bus to Brotas', 0.5, 1],
    ['$PNB', 'Train to Paranapiacaba', 0.5, 1],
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
  // retune: transport lines and new links
  ['ZOO', 'BOT'], ['SAN', 'GUA'],
  // retune: transport lines and new links
  
  
  // retune: transport lines and new links
  // retune: transport lines and new links
  ['GON', 'SAN'], ['GON', 'GUA'], ['SSB', 'ILH'], ['SSB', 'UBA'], ['CPS', 'HOL'], ['$L1', 'TIE'], ['$L1', 'LUZ'],
  ['$L1', 'SBB'], ['$L1', 'SEC'], ['$L1', 'LIB'], ['$L1', 'JAB'], ['$L2', 'PAU'], ['$L2', 'MAS'], ['$L2', 'TRI'],
  ['$L2', 'CNL'], ['$L2', 'VIL'], ['$L3', 'BFU'], ['$L3', 'REP'], ['$L3', 'TMU'], ['$L3', 'SEC'], ['$L3', 'FUT'],
  ['$L4', 'LUZ'], ['$L4', 'REP'], ['$L4', 'PAU'], ['$L4', 'OSC'], ['$L4', 'PFS'], ['$L4', 'BUT'], ['$IBI', 'PAU'],
  ['$IBI', 'IBI'], ['$IBI', 'MAM'], ['$IBI', 'AFR'], ['$C9', 'PFS'], ['$C9', 'VLA'], ['$C9', 'INT'], ['$C13', 'LUZ'],
  ['$C13', 'GRU'], ['$EMB', 'PFS'], ['$EMB', 'EMB'], ['$IPI', 'SEC'], ['$IPI', 'IPI'], ['$IPI', 'ZOO'], ['$IPI', 'BOT'],
  ['$SAN', 'JAB'], ['$SAN', 'GON'], ['$SAN', 'SAN'], ['$GJB', 'JAB'], ['$GJB', 'GON'], ['$GJB', 'GUA'], ['$UBA', 'TIE'],
  ['$UBA', 'UBA'], ['$UBA', 'PRT'], ['$ILB', 'TIE'], ['$ILB', 'SSB'], ['$ILB', 'ILH'], ['$CAM', 'TIE'], ['$CAM', 'APA'],
  ['$CAM', 'CAM'], ['$HOL', 'BFU'], ['$HOL', 'CPS'], ['$HOL', 'HOL'], ['$BRO', 'BFU'], ['$BRO', 'BRO'], ['$PNB', 'LUZ'],
  ['$PNB', 'PNP'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['SAN', 'UBA'], ['SAN', 'ILH'], ['SAN', 'CAM'], ['SAN', 'HOL'], ['SAN', 'BRO'], ['SAN', 'GRU'], ['GUA', 'UBA'], ['GUA', 'ILH'],
  ['GUA', 'CAM'], ['GUA', 'HOL'], ['GUA', 'BRO'], ['GUA', 'GRU'], ['UBA', 'CAM'], ['UBA', 'HOL'], ['UBA', 'BRO'], ['UBA', 'GRU'],
  ['ILH', 'CAM'], ['ILH', 'HOL'], ['ILH', 'BRO'], ['ILH', 'GRU'], ['CAM', 'HOL'], ['CAM', 'BRO'], ['HOL', 'BRO'], ['BRO', 'GRU'],
  ['ZOO', 'BUT'], ['ZOO', 'EMB'], ['INT', 'BUT'], ['INT', 'EMB'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
