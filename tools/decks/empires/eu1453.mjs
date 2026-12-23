// Europe in 1453 empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A starting deck
// under Europe; it gives the visas for Bruges, Florence, Venice and the Hanseatic League.
// The kingdoms and states in the year Constantinople fell and the Hundred Years' War ended. The Holy Roman Empire is
// shown as its larger states; Poland and Lithuania shared a king but are two tiles.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'Europe1453Deck', title: 'Europe in 1453', year: 1453, tileSet: 'Europe1453', summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.71), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 6 of 62 tiles have 2 copies' };

export const provinces = [
  ['ENG', 'England', 1, 'London', 'England, Wales and Calais'],
  ['SCO', 'Scotland', 1, 'Edinburgh', 'Scotland'],
  ['IRE', 'Ireland', 1, 'Dublin', 'Ireland'],
  ['FRC', 'France', 2, 'Paris', 'most of France'],
  ['BRE', 'Brittany', 1, 'Nantes', 'Brittany'],
  ['BUR', 'Burgundian state', 1, 'Dijon and Brussels', 'Burgundy, Franche-Comté, Belgium, the Netherlands and Luxembourg'],
  ['LOR', 'Lorraine', 1, 'Nancy', 'Lorraine'],
  ['RHI', 'The Rhine electorates', 1, 'Cologne, Mainz and Trier', 'the Rhineland and Westphalia'],
  ['PAL', 'Electoral Palatinate', 1, 'Heidelberg', 'the Palatinate and northern Baden'],
  ['SWB', 'Swabia', 1, 'Stuttgart', 'Württemberg and Baden'],
  ['SWI', 'Swiss Confederacy', 1, 'Lucerne', 'central and northern Switzerland'],
  ['SAV', 'Savoy', 1, 'Chambéry', 'Savoy, Piedmont and Nice'],
  ['MIL', 'Milan', 1, 'Milan', 'Lombardy'],
  ['GEN', 'Genoa', 1, 'Genoa', 'Liguria and Corsica'],
  ['VNC', 'Venice', 1, 'Venice', 'the Veneto, Friuli, Dalmatia and Greek islands'],
  ['FLO', 'Florence', 1, 'Florence', 'Tuscany'],
  ['PAP', 'Papal States', 1, 'Rome', 'central Italy'],
  ['NAP', 'Naples', 1, 'Naples', 'southern Italy'],
  ['SCL', 'Sicily', 1, 'Palermo', 'Sicily'],
  ['CAS', 'Castile', 1, 'Valladolid', 'most of Spain'],
  ['ARA', 'Crown of Aragon', 1, 'Barcelona and Zaragoza', 'Aragon, Catalonia, Valencia and the Balearics'],
  ['PTG', 'Portugal', 1, 'Lisbon', 'Portugal'],
  ['NAV', 'Navarre', 1, 'Pamplona', 'Navarre'],
  ['GRA', 'Granada', 1, 'Granada', 'eastern Andalusia'],
  ['ATR', 'Austria', 2, 'Vienna', 'Austria, Tyrol, Slovenia and Alsace'],
  ['BAV', 'Bavaria', 1, 'Munich and Landshut', 'Bavaria'],
  ['SAX', 'Saxony', 1, 'Wittenberg and Dresden', 'Saxony and Thuringia'],
  ['BRU', 'Brunswick-Lüneburg', 1, 'Brunswick', 'Lower Saxony'],
  ['BRD', 'Brandenburg', 1, 'Berlin', 'Brandenburg'],
  ['POM', 'Pomerania', 1, 'Stettin', 'Pomerania'],
  ['BOH', 'Bohemia', 1, 'Prague', 'Czechia, Silesia and Lusatia'],
  ['HNG', 'Hungary', 2, 'Buda', 'Hungary, Slovakia, Transylvania and Croatia'],
  ['PLN', 'Poland', 1, 'Kraków', 'southern and central Poland'],
  ['LIT', 'Lithuania', 2, 'Vilnius', 'Lithuania, Belarus and much of Ukraine'],
  ['TEU', 'Teutonic Order', 1, 'Marienburg', 'northern Poland and Kaliningrad'],
  ['LIV', 'Livonian Order', 1, 'Riga', 'Latvia and Estonia'],
  ['NOV', 'Novgorod', 1, 'Novgorod', 'north-western Russia'],
  ['MSC', 'Muscovy', 1, 'Moscow', 'central Russia'],
  ['KZN', 'Khanate of Kazan', 1, 'Kazan', 'Tatarstan'],
  ['HOR', 'Great Horde', 1, 'Sarai', 'the lower Volga'],
  ['CRM', 'Crimean Khanate', 1, 'Qırq Yer', 'Crimea'],
  ['MOL', 'Moldavia', 1, 'Suceava', 'Moldova and eastern Romania'],
  ['WAL', 'Wallachia', 1, 'Târgoviște', 'southern Romania'],
  ['SER', 'Serbian Despotate', 1, 'Smederevo', 'Serbia'],
  ['BOS', 'Bosnia', 1, 'Bobovac', 'Bosnia and Herzegovina'],
  ['LEZ', 'Albania (League of Lezhë)', 1, 'Krujë', 'Albania'],
  ['OTT', 'Ottoman Empire', 2, 'Constantinople', 'Turkey, Bulgaria, Greece and North Macedonia'],
  ['MOR', 'Despotate of the Morea', 1, 'Mystras', 'the Peloponnese'],
  ['TRE', 'Empire of Trebizond', 1, 'Trebizond', 'the Black Sea coast of Turkey'],
  ['KAR', 'Karaman', 1, 'Konya', 'south-central Turkey'],
  ['CYK', 'Kingdom of Cyprus', 1, 'Nicosia', 'Cyprus'],
  ['RHD', 'Knights of Rhodes', 1, 'Rhodes', 'Rhodes and the Dodecanese'],
  ['DEN', 'Denmark', 1, 'Copenhagen', 'Denmark and Scania'],
  ['SWD', 'Sweden', 1, 'Stockholm', 'Sweden and Finland'],
  ['NRW', 'Norway', 1, 'Oslo', 'Norway'],
];

export const borders = pairs(`
  ENG-SCO ENG-IRE ENG-FRC ENG-BUR FRC-BRE FRC-BUR FRC-LOR FRC-NAV FRC-ARA FRC-CAS FRC-SAV BUR-LOR BUR-RHI BUR-SWI LOR-RHI
  LOR-ATR LOR-PAL RHI-PAL RHI-BRU PAL-SWB PAL-BAV SWI-SAV SWI-MIL SWI-ATR SWI-SWB SAV-MIL SAV-GEN MIL-GEN MIL-VNC MIL-ATR
  GEN-FLO VNC-ATR VNC-PAP VNC-HNG VNC-BOS VNC-LEZ FLO-PAP PAP-NAP NAP-SCL CAS-PTG CAS-ARA CAS-NAV CAS-GRA ARA-NAV
  ATR-SWB ATR-BAV ATR-BOH ATR-HNG BAV-BOH BAV-SWB SAX-BOH SAX-BRD SAX-BRU BRD-BRU BRD-POM BRD-PLN BRD-TEU BRD-BOH POM-TEU
  POM-PLN BOH-PLN BOH-HNG HNG-PLN HNG-MOL HNG-WAL HNG-SER HNG-BOS PLN-TEU PLN-LIT PLN-MOL LIT-TEU LIT-LIV LIT-NOV LIT-MSC
  LIT-HOR LIT-CRM LIT-MOL LIV-NOV NOV-MSC NOV-SWD MSC-HOR MSC-KZN HOR-CRM HOR-KZN MOL-WAL WAL-OTT WAL-SER SER-OTT SER-BOS
  BOS-OTT LEZ-OTT OTT-MOR OTT-TRE OTT-KAR VNC-MOR DEN-SWD SWD-NRW
`);

export const links = [
  ['$ATL', 'Atlantic Ocean', 1, ['ENG', 'IRE', 'SCO', 'FRC', 'BRE', 'CAS', 'PTG', 'NRW']],
  ['$NSE', 'North Sea', 1, ['ENG', 'SCO', 'BUR', 'DEN', 'NRW']],
  ['$BAL', 'Baltic Sea', 1, ['DEN', 'SWD', 'POM', 'TEU', 'LIV', 'NOV', 'LIT']],
  ['$MED', 'Mediterranean Sea', 2, ['ARA', 'CAS', 'GRA', 'FRC', 'GEN', 'FLO', 'PAP', 'NAP', 'SCL', 'RHD', 'CYK', 'OTT', 'MOR']],
  ['$ADR', 'Adriatic Sea', 1, ['VNC', 'PAP', 'NAP', 'LEZ']],
  ['$BLK', 'Black Sea', 1, ['OTT', 'TRE', 'CRM', 'WAL', 'MOL']],
  ['$DAN', 'Danube', 1, ['BAV', 'ATR', 'HNG', 'SER', 'WAL', 'OTT']],
];
