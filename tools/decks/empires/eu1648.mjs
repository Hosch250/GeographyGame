// Europe after Westphalia (1648) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// A starting deck under Europe; it gives the visas for Amsterdam, London, Paris and the Grand Tour.
// The map the Peace of Westphalia drew. The Holy Roman Empire's hundreds of states are grouped into its larger ones
// and a few regions (Franconia, Swabia, the Rhine electorates); the rest of Europe is shown state by state.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'Europe1648Deck', title: 'Europe after Westphalia', year: 1648, tileSet: 'Europe1648', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 6 of 55 tiles have 2 copies' };

export const provinces = [
  ['ENG', 'England', 1, 'London', 'England and Wales'],
  ['SCO', 'Scotland', 1, 'Edinburgh', 'Scotland'],
  ['IRE', 'Ireland', 1, 'Kilkenny and Dublin', 'Ireland'],
  ['FRC', 'France', 2, 'Paris', 'France, with Alsace newly won'],
  ['SPN', 'Spain', 1, 'Madrid', 'Spain'],
  ['PTG', 'Portugal', 1, 'Lisbon', 'Portugal, independent again since 1640'],
  ['SNL', 'Spanish Netherlands', 1, 'Brussels', 'Belgium and Luxembourg'],
  ['DUT', 'Dutch Republic', 1, 'The Hague', 'the Netherlands, its independence recognized in 1648'],
  ['FCH', 'Franche-Comté', 1, 'Dole', 'Franche-Comté'],
  ['LOR', 'Lorraine', 1, 'Nancy', 'Lorraine'],
  ['SWI', 'Swiss Confederacy', 1, 'Bern and Zürich', 'Switzerland, independent of the Empire from 1648'],
  ['SAV', 'Savoy', 1, 'Turin', 'Savoy, Piedmont and Nice'],
  ['MIL', 'Milan', 1, 'Milan', 'Lombardy, ruled by Spain'],
  ['GEN', 'Genoa', 1, 'Genoa', 'Liguria and Corsica'],
  ['VNC', 'Venice', 1, 'Venice', 'the Veneto, Friuli, Dalmatia and Crete'],
  ['TUS', 'Tuscany', 1, 'Florence', 'Tuscany'],
  ['PAP', 'Papal States', 1, 'Rome', 'central Italy'],
  ['NAP', 'Naples', 1, 'Naples', 'southern Italy, ruled by Spain'],
  ['SCL', 'Sicily', 1, 'Palermo', 'Sicily, ruled by Spain'],
  ['SAR', 'Sardinia', 1, 'Cagliari', 'Sardinia, ruled by Spain'],
  ['ATR', 'Austria', 1, 'Vienna', 'Austria, Tyrol and Slovenia'],
  ['BOH', 'Bohemia', 1, 'Prague', 'Czechia and Silesia'],
  ['BAV', 'Bavaria', 1, 'Munich', 'Bavaria and the Upper Palatinate'],
  ['FRK', 'Franconia', 1, 'Würzburg and Nuremberg', 'northern Bavaria'],
  ['SWB', 'Swabia', 1, 'Stuttgart', 'Württemberg and Baden'],
  ['PAL', 'Electoral Palatinate', 1, 'Heidelberg', 'the Palatinate'],
  ['RHI', 'The Rhine electorates', 1, 'Cologne, Mainz and Trier', 'the Rhineland and Westphalia'],
  ['HES', 'Hesse', 1, 'Kassel', 'Hesse'],
  ['SAX', 'Saxony', 1, 'Dresden', 'Saxony, Thuringia and Lusatia'],
  ['BRU', 'Brunswick-Lüneburg', 1, 'Celle', 'Lower Saxony'],
  ['BRD', 'Brandenburg', 1, 'Berlin', 'Brandenburg and Further Pomerania'],
  ['MEC', 'Mecklenburg', 1, 'Schwerin', 'Mecklenburg'],
  ['SPO', 'Swedish Pomerania', 1, 'Stettin', 'Western Pomerania, with Bremen and Verden'],
  ['DPR', 'Ducal Prussia', 1, 'Königsberg', 'Kaliningrad and north-eastern Poland'],
  ['DEN', 'Denmark', 1, 'Copenhagen', 'Denmark, Schleswig-Holstein and Scania'],
  ['NRW', 'Norway', 1, 'Christiania', 'Norway'],
  ['SWD', 'Sweden', 1, 'Stockholm', 'Sweden, Finland, Estonia and Livonia'],
  ['PLN', 'Poland', 2, 'Warsaw', 'Poland and western Ukraine'],
  ['LIT', 'Lithuania', 1, 'Vilnius', 'Lithuania and Belarus'],
  ['CRL', 'Courland', 1, 'Mitau', 'western Latvia'],
  ['MSC', 'Tsardom of Russia', 1, 'Moscow', 'Russia'],
  ['CRM', 'Crimean Khanate', 1, 'Bakhchysarai', 'Crimea and the steppe north of it'],
  ['OTT', 'Ottoman Empire', 2, 'Constantinople', 'the Balkans, Turkey and central Hungary'],
  ['HNG', 'Royal Hungary', 1, 'Pressburg', 'Slovakia, western Hungary and Croatia'],
  ['TRA', 'Transylvania', 1, 'Gyulafehérvár', 'Transylvania'],
  ['MOL', 'Moldavia', 1, 'Iași', 'Moldova and eastern Romania'],
  ['WAL', 'Wallachia', 1, 'Târgoviște', 'southern Romania'],
  ['RAG', 'Ragusa', 1, 'Ragusa', 'Dubrovnik'],
];

export const borders = pairs(`
  ENG-SCO ENG-IRE FRC-SPN FRC-SNL FRC-LOR FRC-FCH FRC-SWI FRC-SAV FRC-PAL FRC-SWB SPN-PTG SNL-DUT SNL-LOR SNL-RHI DUT-RHI
  LOR-RHI LOR-PAL LOR-FCH FCH-SWI FCH-SAV SWI-SAV SWI-MIL SWI-ATR SWI-SWB SAV-MIL SAV-GEN MIL-VNC MIL-GEN GEN-TUS GEN-SAR
  VNC-ATR VNC-PAP VNC-HNG VNC-OTT TUS-PAP PAP-NAP NAP-SCL ATR-SWB ATR-BAV ATR-BOH ATR-HNG BOH-BAV BOH-SAX BOH-BRD BOH-PLN
  BOH-HNG BOH-FRK BAV-SWB BAV-FRK FRK-SWB FRK-HES FRK-SAX FRK-PAL FRK-RHI SWB-PAL PAL-RHI RHI-HES HES-SAX HES-BRU SAX-BRU
  SAX-BRD BRU-BRD BRU-SPO BRU-MEC BRD-PLN BRD-MEC BRD-SPO MEC-SPO DPR-PLN DPR-LIT PLN-LIT PLN-MOL PLN-MSC PLN-CRM PLN-HNG
  LIT-CRL LIT-SWD LIT-MSC CRL-SWD SWD-MSC SWD-NRW SWD-DEN MSC-CRM CRM-MOL OTT-HNG OTT-TRA OTT-WAL OTT-MOL OTT-RAG HNG-TRA
  TRA-MOL TRA-WAL MOL-WAL
`);

export const links = [
  ['$ATL', 'Atlantic Ocean', 1, ['ENG', 'IRE', 'SCO', 'FRC', 'SPN', 'PTG']],
  ['$NSE', 'North Sea', 2, ['ENG', 'SCO', 'DUT', 'SNL', 'DEN', 'NRW', 'SPO']],
  ['$BAL', 'Baltic Sea', 2, ['DEN', 'SWD', 'SPO', 'MEC', 'BRD', 'DPR', 'PLN', 'CRL']],
  ['$MED', 'Mediterranean Sea', 2, ['SPN', 'FRC', 'SAV', 'GEN', 'TUS', 'PAP', 'NAP', 'SCL', 'SAR', 'VNC', 'OTT', 'RAG']],
  ['$BLK', 'Black Sea', 1, ['OTT', 'CRM', 'MOL', 'WAL']],
  ['$DAN', 'Danube', 1, ['BAV', 'ATR', 'HNG', 'OTT', 'WAL']],
  ['$RHN', 'Rhine', 1, ['SWI', 'FRC', 'SWB', 'PAL', 'RHI', 'DUT']],
];
