// La Paz destination deck (Grand Tour plan). City deck under Bolivia. Not balanced yet.
// Day trips leave from El Alto Airport (LPB), the main bus terminal or the cemetery minibuses up to El Alto and Lake Titicaca.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'LapazDeck',
  title: 'La Paz',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.9 (mean 1.07, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  centro: [
    ['PMU', 'Plaza Murillo', 0.5, 2],
    ['CAT', 'La Paz Cathedral', 0.5, 2],
    ['PAL', 'Palacio Quemado', 0.5, 2],
    ['JAE', 'Calle Jaén museums', 0.5, 2],
    ['SFR', 'San Francisco Basilica', 0.5, 2],
    ['SAG', 'Calle Sagárnaga', 0.5, 2],
    ['WIT', 'Witches\' Market', 0.5, 2],
    ['COC', 'Coca Museum', 0.5, 2],
    ['ETH', 'Ethnography and Folklore Museum', 0.5, 2],
    ['MER', 'Mercado Rodríguez', 0.5, 2, 'am'],
    ['LAN', 'Mercado Lanza', 0.5, 2],
    ['SAL', 'Salteñas breakfast', 0.5, 2, 'am'],
    ['PFS', 'Peña folk show', 0.5, 2, 'pm'],
    ['KIL', 'Kilometro Cero viewpoint', 0.5, 2],
    ['SPE', 'San Pedro square', 0.5, 2],
    ['MUS', 'Museo Nacional de Arte', 0.5, 2],
    ['TEA', 'Teatro Municipal', 0.5, 2],
    ['PRA', 'El Prado', 0.5, 2],
    ['API', 'Api breakfast at Mercado Camacho', 0.5, 2],
    ['LIN', 'Calle Linares crafts', 0.5, 2],
    ['CEM', 'Cementerio General murals', 0.5, 2],
    ['ABA', 'Plaza Abaroa cafés', 0.5, 2],
    ['MON', 'Montículo lookout', 0.5, 2],
    ['ANT', 'Anticuchos at night', 0.5, 2],
    ['LAI', 'Laikakota lookout', 0.5, 2],
    ['COS', 'Museo Costumbrista', 0.5, 2],
    ['CMA', 'Mercado Camacho', 0.5, 2],
    ['PQC', 'Parque Urbano Central', 0.5, 2],
  ],
  elAltoAndTheCableCars: [
    ['ALT', 'El Alto 16 de Julio market', 0.5, 1, 'am'],
    ['CHO', 'Cholita wrestling', 0.5, 1, 'pm'],
    ['CHT', 'Cholets of El Alto', 0.5, 1],
    ['MIR', 'Mi Teleférico views', 0.5, 1],
    ['KKL', 'Killi Killi lookout', 0.5, 1],
    ['BRU', 'Yatiris of El Alto', 0.5, 1],
  ],
  zonaSur: [
    ['MOO', 'Valle de la Luna', 0.5, 1],
    ['MUE', 'Muela del Diablo', 0.5, 2],
    ['SAN', 'San Miguel cafés', 0.5, 2],
    ['GUS', 'Gustu restaurant', 0.5, 1, 'pm'],
    ['ANI', 'Valle de las Animas', 1, 2],
    ['MAL', 'Mallasa zoo', 0.5, 1],
    ['CAL', 'Calacoto restaurants', 0.5, 1],
    ['JBC', 'Cota Cota botanical garden', 0.5, 1],
    ['ACH', 'Achumani market', 0.5, 2],
  ],
  mountains: [
    ['CHA', 'Chacaltaya', 1, 1],
    ['HUA', 'Huayna Potosí', 1, 1],
    ['ILL', 'Illimani view', 0.5, 1],
    ['CDR', 'Condoriri', 1, 1],
    ['DEA', 'Death Road by bike', 1, 1],
    ['MLL', 'Milluni lake', 0.5, 1],
    ['ZON', 'Zongo valley', 0.5, 1],
  ],
  lakeTiticaca: [
    ['COP', 'Copacabana', 1, 2],
    ['SOL', 'Isla del Sol', 1, 2],
    ['LUN', 'Isla de la Luna', 1, 2],
    ['HRB', 'Huatajata reed boats', 1, 2],
    ['TIK', 'Tiquina strait', 0.5, 2],
    ['BAS', 'Copacabana basilica', 0.5, 2],
    ['CCV', 'Cerro Calvario sunset', 0.5, 2],
    ['TRU', 'Trout lunch', 0.5, 2],
    ['CHU', 'Chúa fishing village', 0.5, 2],
    ['CMK', 'Copacabana lakeside stalls', 0.5, 2],
  ],
  dayTrips: [
    ['TIW', 'Tiwanaku', 1, 2],
    ['COR', 'Coroico', 1, 2],
    ['YUN', 'Yungas coffee', 1, 2],
    ['SOR', 'Sorata', 1, 2],
    ['RUR', 'Rurrenabaque and Madidi', 1, 2],
    ['UYU', 'Uyuni salt flats', 1, 2],
    ['POT', 'Potosí silver mines', 1, 2],
    ['SUC', 'Sucre', 1, 2],
    ['ORU', 'Oruro Carnival', 1, 2],
    ['LPB', 'El Alto Airport', 0.5, 2],
    ['CPZ', 'Coroico plaza', 0.5, 2],
    ['ORM', 'Oruro mining museum', 0.5, 2],
  ],
  transport: [
    ['$TRJ', 'Teleférico red line', 0.5, 1],
    ['$TAM', 'Teleférico yellow line', 0.5, 1],
    ['$TVE', 'Teleférico green line', 0.5, 1],
    ['$TCE', 'Teleférico white and sky-blue lines', 0.5, 1],
    ['$MIC', 'Micro to Valle de la Luna', 0.5, 1],
    ['$CHB', 'Bus up to Chacaltaya', 0.5, 1],
    ['$COP', 'Bus to Copacabana', 0.5, 1],
    ['$BOA', 'Boat to Isla del Sol', 0.5, 1],
    ['$TIW', 'Bus to Tiwanaku', 0.5, 1],
    ['$YUN', 'Minibus to the Yungas', 0.5, 1],
    ['$SOR', 'Bus to Sorata', 0.5, 1],
    ['$SUD', 'Bus south', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
  ],
};

export const links = [
  // the centre
  ['PMU', 'CAT'], ['CAT', 'PAL'], ['PMU', 'JAE'], ['PMU', 'ETH'], ['SFR', 'SAG'], ['SAG', 'WIT'], ['WIT', 'COC'],
  ['SFR', 'LAN'], ['LAN', 'MER'], ['MER', 'SAL'], ['PFS', 'SAG'], ['KIL', 'JAE'], ['SFR', 'PMU'],
  // El Alto and the cable cars
  ['ALT', 'CHO'], ['ALT', 'CHT'], ['MIR', 'KKL'], ['KKL', 'JAE'], ['MIR', 'ALT'], ['ALT', 'LPB'],
  // the Zona Sur
  ['MOO', 'MAL'], ['MOO', 'MUE'], ['SAN', 'GUS'], ['SAN', 'MOO'], ['ANI', 'MUE'], ['SAN', 'MER'],
  // the mountains
  ['LPB', 'CHA'], ['CHA', 'HUA'], ['HUA', 'CDR'], ['ILL', 'MUE'], ['DEA', 'COR'], ['COR', 'YUN'], ['CHA', 'DEA'],
  // Lake Titicaca
  ['TIK', 'COP'], ['COP', 'SOL'], ['SOL', 'LUN'], ['HRB', 'TIK'], ['ALT', 'HRB'],
  // day trips
  ['LPB', 'TIW'], ['HRB', 'SOR'], ['ORU', 'LPB'], ['ORU', 'UYU'], ['UYU', 'POT'], ['POT', 'SUC'],
  // transport
  
  
  // retune: transport lines and new links
  ['$TRJ', 'CEM'], ['$TRJ', 'ALT'], ['$TRJ', 'CHO'], ['$TRJ', 'CHT'], ['$TAM', 'PRA'], ['$TAM', 'ABA'], ['$TAM', 'MIR'],
  ['$TAM', 'KKL'], ['$TVE', 'ABA'], ['$TVE', 'SAN'], ['$TVE', 'CAL'], ['$TVE', 'JBC'], ['$TVE', 'ACH'], ['$TCE', 'PMU'],
  ['$TCE', 'SFR'], ['$TCE', 'PRA'], ['$TCE', 'LAI'], ['$TCE', 'PQC'], ['$MIC', 'SAN'], ['$MIC', 'MOO'], ['$MIC', 'MAL'],
  ['$MIC', 'MUE'], ['$MIC', 'ANI'], ['$CHB', 'ALT'], ['$CHB', 'CHA'], ['$CHB', 'MLL'], ['$CHB', 'HUA'], ['$CHB', 'ZON'],
  ['$CHB', 'CDR'], ['$COP', 'CEM'], ['$COP', 'CHU'], ['$COP', 'HRB'], ['$COP', 'TIK'], ['$COP', 'COP'], ['$COP', 'BAS'],
  ['$COP', 'CMK'], ['$BOA', 'CMK'], ['$BOA', 'SOL'], ['$BOA', 'LUN'], ['$TIW', 'CEM'], ['$TIW', 'TIW'], ['$YUN', 'KKL'],
  ['$YUN', 'DEA'], ['$YUN', 'CPZ'], ['$YUN', 'COR'], ['$YUN', 'YUN'], ['$SOR', 'CEM'], ['$SOR', 'SOR'], ['$SUD', 'PRA'],
  ['$SUD', 'ORM'], ['$SUD', 'ORU'], ['$SUD', 'POT'], ['$SUD', 'SUC'], ['$SUD', 'UYU'], ['$FLT', 'LPB'], ['$FLT', 'RUR'],
  ['$FLT', 'UYU'], ['$FLT', 'SUC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
