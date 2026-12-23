// Denmark destination deck (Grand Tour plan). Country deck under Europe. Not balanced yet.
// Copenhagen (CPH) is the hub; the DSB intercity crosses the Great Belt to Funen and Jutland, and ferries serve the islands.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'DenmarkDeck',
  title: 'Denmark',
  tripDays: 8,
  templateFullDays: 2,
  summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.80, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  copenhagen: [
    ['CPH', 'Kastrup Airport', 0.5, 4],
    ['NYH', 'Nyhavn', 0.5, 4],
    ['TIV', 'Tivoli Gardens', 0.5, 3, 'pm'],
    ['LIT', 'Little Mermaid', 0.5, 3],
    ['ROS', 'Rosenborg Castle', 0.5, 3],
    ['AMA', 'Amalienborg changing of the guard', 0.5, 3],
    ['CHR', 'Christiansborg', 0.5, 3],
    ['CHN', 'Christiania', 0.5, 3],
    ['ROU', 'Round Tower', 0.5, 3],
    ['GLY', 'Ny Carlsberg Glyptotek', 0.5, 3],
    ['SMK', 'National Gallery', 0.5, 3],
    ['DES', 'Design Museum', 0.5, 3],
    ['STR', 'Strøget', 0.5, 3],
    ['TOR', 'Torvehallerne smørrebrød', 0.5, 3],
    ['COP', 'CopenHill ski slope', 0.5, 3],
    ['HAR', 'Harbour baths', 0.5, 3],
    ['CAN', 'Canal tour', 0.5, 3],
    ['REF', 'Reffen street food', 0.5, 3, 'pm'],
    ['HYG', 'Hygge evening', 0.5, 3, 'pm'],
  ],
  zealand: [
    ['LOU', 'Louisiana Museum', 1, 3],
    ['KRO', 'Kronborg Castle', 1, 3],
    ['FRE', 'Frederiksborg Castle', 1, 3],
    ['ROK', 'Roskilde Viking Ship Museum', 1, 3],
    ['RFE', 'Roskilde Festival', 1, 3],
    ['DYR', 'Dyrehavsbakken', 0.5, 3],
    ['FBG', 'Frederiksberg Gardens', 0.5, 3],
    ['STE', 'Stevns Klint', 1, 3],
    ['MON', 'Møns Klint', 1, 3],
    ['TRE', 'Trelleborg fortress', 1, 3],
    ['ARK', 'Arken', 0.5, 3],
  ],
  funen: [
    ['ODE', 'Odense', 1, 3],
    ['HCA', 'H.C. Andersen House', 0.5, 3],
    ['EGE', 'Egeskov Castle', 1, 3],
    ['SVE', 'Svendborg', 1, 3],
    ['AER', 'Ærø', 1, 3],
    ['LAD', 'Ladby Viking ship', 0.5, 3],
  ],
  jutland: [
    ['AAR', 'Aarhus', 1, 4],
    ['ARO', 'ARoS rainbow panorama', 0.5, 4],
    ['DEN', 'Den Gamle By', 0.5, 4],
    ['MOE', 'Moesgaard Museum', 1, 3],
    ['LEG', 'Legoland', 1, 4],
    ['LGH', 'LEGO House', 1, 3],
    ['JEL', 'Jelling stones', 0.5, 3],
    ['RIB', 'Ribe', 1, 4],
    ['WAD', 'Wadden Sea oysters', 1, 3],
    ['FAN', 'Fanø', 1, 4],
    ['SKA', 'Skagen', 1, 4],
    ['GRE', 'Grenen where seas meet', 0.5, 3],
    ['RAB', 'Råbjerg Mile', 1, 3],
    ['COL', 'Cold Hawaii surf', 1, 4],
    ['THY', 'Thy National Park', 1, 3],
    ['LIM', 'Limfjord', 1, 3],
    ['AAL', 'Aalborg', 1, 4],
    ['LIN', 'Lindholm Høje', 0.5, 3],
    ['TIR', 'Tirpitz Museum', 1, 3],
    ['SIL', 'Silkeborg lakes', 1, 3],
  ],
  islands: [
    ['BOR', 'Bornholm', 1, 3],
    ['RON', 'Round churches', 0.5, 3],
    ['HAM', 'Hammershus', 1, 3],
    ['SMO', 'Smokehouse herring', 0.5, 3],
    ['FAR', 'Faroe Islands', 1, 3],
  ],
  transport: [
    ['$DSB', 'DSB train', 1, 3],
    ['$BIK', 'City bike', 0.5, 3],
    ['$MET', 'Metro', 0.5, 3],
    ['$FER', 'Island ferry', 1, 3],
    ['$HAR', 'Harbour bus', 0.5, 3],
  ],
};

export const links = [
  // Copenhagen
  ['CPH', 'STR'], ['NYH', 'AMA'], ['AMA', 'LIT'], ['NYH', 'STR'], ['STR', 'ROU'], ['ROU', 'ROS'], ['CHR', 'STR'],
  ['CHN', 'CHR'], ['GLY', 'TIV'], ['SMK', 'ROS'], ['DES', 'AMA'], ['TOR', 'ROS'], ['COP', 'REF'], ['REF', 'CHN'],
  ['HAR', 'TIV'], ['CAN', 'NYH'], ['HYG', 'NYH'], ['TIV', 'STR'],
  // Zealand
  ['LOU', 'KRO'], ['KRO', 'FRE'], ['FRE', 'ROK'], ['ROK', 'RFE'], ['DYR', 'LOU'], ['FBG', 'TIV'], ['LOU', 'CPH'],
  ['STE', 'MON'], ['ARK', 'STE'], ['ARK', 'CPH'], ['TRE', 'ROK'], ['ROK', 'CPH'],
  // Funen
  ['ODE', 'HCA'], ['ODE', 'EGE'], ['EGE', 'SVE'], ['SVE', 'AER'], ['LAD', 'ODE'], ['TRE', 'ODE'],
  // Jutland
  ['AAR', 'ARO'], ['AAR', 'DEN'], ['AAR', 'MOE'], ['AAR', 'SIL'], ['LEG', 'LGH'], ['LGH', 'JEL'], ['JEL', 'SIL'],
  ['RIB', 'WAD'], ['WAD', 'FAN'], ['RIB', 'LEG'], ['SKA', 'GRE'], ['SKA', 'RAB'], ['AAL', 'SKA'], ['AAL', 'LIN'],
  ['AAL', 'LIM'], ['LIM', 'THY'], ['THY', 'COL'], ['TIR', 'RIB'], ['ODE', 'LEG'], ['AAR', 'AAL'],
  // the islands
  ['BOR', 'RON'], ['BOR', 'HAM'], ['BOR', 'SMO'], ['FAR', 'CPH'], ['BOR', 'CPH'],
  // transport
  ['$DSB', 'CPH'], ['$DSB', 'ROK'], ['$DSB', 'ODE'], ['$DSB', 'AAR'], ['$DSB', 'AAL'], ['$DSB', 'RIB'],
  ['$DSB', 'SKA'], ['$BIK', 'NYH'], ['$BIK', 'CHN'], ['$BIK', 'FBG'], ['$BIK', 'ROS'], ['$MET', 'CPH'],
  ['$MET', 'NYH'], ['$MET', 'TOR'], ['$MET', 'CHN'], ['$FER', 'BOR'], ['$FER', 'AER'], ['$FER', 'FAN'],
  ['$FER', 'SVE'], ['$FER', 'FAR'], ['$HAR', 'NYH'], ['$HAR', 'REF'], ['$HAR', 'HAR'], ['$HAR', 'COP'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
