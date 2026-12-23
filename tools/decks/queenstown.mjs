// Queenstown destination deck (Grand Tour plan). City deck under New Zealand. Not balanced yet.
// Day trips leave from Queenstown Airport (ZQN), the Steamer Wharf for the lake, or the coach stops on Camp Street for Milford and Te Anau.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'QueenstownDeck',
  title: 'Queenstown',
  tripDays: 8,
  templateFullDays: 4,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.73, 0.1% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  townAndLakefront: [
    ['GON', 'Skyline gondola', 0.5, 3],
    ['LUG', 'Skyline luge', 0.5, 2],
    ['FER', 'Fergburger', 0.5, 2],
    ['BEA', 'Queenstown beach', 0.5, 3],
    ['GAR', 'Queenstown Gardens disc golf', 0.5, 2],
    ['KIW', 'Kiwi Birdlife Park', 0.5, 2],
    ['STE', 'TSS Earnslaw steamship', 0.5, 2],
    ['WAL', 'Walter Peak farm dinner', 0.5, 2, 'pm'],
    ['ICE', 'Ice bar', 0.5, 2, 'pm'],
    ['SKY', 'Stargazing above the Skyline', 0.5, 2, 'pm'],
  ],
  adrenaline: [
    ['BUN', 'Kawarau Bridge bungy', 0.5, 2],
    ['NEV', 'Nevis Bungy', 0.5, 2],
    ['SWI', 'Shotover Canyon Swing', 0.5, 2],
    ['JET', 'Shotover Jet', 0.5, 2],
    ['SKD', 'Skydive over the Remarkables', 0.5, 2, 'am'],
    ['PAR', 'Paragliding off Bob\'s Peak', 0.5, 2],
    ['RAF', 'Shotover River rafting', 0.5, 2],
    ['ZIP', 'Ziptrek Ecotours', 0.5, 2],
    ['CAN', 'Canyoning in the Routeburn', 1, 2],
  ],
  hikes: [
    ['QHL', 'Queenstown Hill', 0.5, 2, 'am'],
    ['BPK', 'Ben Lomond', 1, 2],
    ['ROY', 'Roy\'s Peak', 1, 2],
    ['TMB', 'Tiki Trail', 0.5, 2],
    ['RRT', 'Routeburn Track day walk', 1, 2],
    ['MPK', 'Moke Lake loop', 0.5, 2],
    ['BRV', 'Bob\'s Cove', 0.5, 2],
  ],
  arrowtown: [
    ['ARR', 'Arrowtown\'s main street', 0.5, 3],
    ['CHI', 'Chinese settlement', 0.5, 2],
    ['GPN', 'Gold panning', 0.5, 2],
    ['AUT', 'Arrowtown in autumn', 0.5, 2],
    ['LAK', 'Lakes District Museum', 0.5, 2],
  ],
  gibbstonAndTheKawarau: [
    ['GIB', 'Gibbston Valley wine tasting', 0.5, 2],
    ['CAV', 'Wine cave', 0.5, 2],
    ['CYC', 'Gibbston River Trail by bike', 0.5, 2],
    ['ONS', 'Onsen Hot Pools', 0.5, 2, 'pm'],
  ],
  glenorchy: [
    ['GLE', 'Glenorchy', 0.5, 2],
    ['PDS', 'Paradise and the Lord of the Rings sites', 1, 2],
    ['DRT', 'Dart River jet boat', 1, 2],
    ['HOR', 'Horse trekking', 0.5, 2],
  ],
  skiFields: [
    ['REM', 'The Remarkables', 1, 2],
    ['COR', 'Coronet Peak', 1, 2],
    ['CAR', 'Cardrona', 1, 2],
  ],
  dayTrips: [
    ['MIL', 'Milford Sound cruise', 1, 3],
    ['MSF', 'Milford Sound scenic flight', 0.5, 3],
    ['DOU', 'Doubtful Sound', 1, 2],
    ['TEA', 'Te Anau glowworm caves', 0.5, 2, 'pm'],
    ['WAN', 'Wanaka and That Wanaka Tree', 1, 3],
    ['ROB', 'Rob Roy Glacier', 1, 3],
    ['CRO', 'Cromwell fruit stalls', 0.5, 2],
    ['CLY', 'Clyde and the rail trail', 1, 2],
    ['MTC', 'Aoraki / Mount Cook', 1, 3],
    ['ZQN', 'Queenstown Airport', 0.5, 3],
  ],
  transport: [
    ['$ORB', 'Orbus', 0.5, 2],
    ['$WTX', 'Water taxi', 0.5, 2],
    ['$HEL', 'Helicopter', 0.5, 2],
    ['$COA', 'Coach to Milford Sound', 0.5, 2],
  ],
};

export const links = [
  // the town and lakefront
  ['BEA', 'FER'], ['FER', 'STE'], ['STE', 'BEA'], ['BEA', 'GAR'], ['GAR', 'KIW'], ['KIW', 'GON'], ['GON', 'LUG'],
  ['GON', 'SKY'], ['STE', 'WAL'], ['ICE', 'FER'], ['SKY', 'LUG'],
  // adrenaline
  ['GON', 'PAR'], ['PAR', 'ZIP'], ['ZIP', 'GON'], ['BUN', 'GIB'], ['BUN', 'NEV'], ['SWI', 'JET'], ['JET', 'RAF'],
  ['SKD', 'ZQN'], ['CAN', 'RRT'],
  // hikes
  ['GON', 'TMB'], ['TMB', 'BPK'], ['QHL', 'GAR'], ['MPK', 'BRV'], ['BRV', 'GLE'], ['ROY', 'WAN'], ['RRT', 'GLE'],
  // Arrowtown
  ['ARR', 'CHI'], ['CHI', 'LAK'], ['LAK', 'ARR'], ['GPN', 'ARR'], ['AUT', 'ARR'], ['ZQN', 'ARR'], ['COR', 'ARR'],
  // Gibbston and the Kawarau
  ['GIB', 'CAV'], ['CAV', 'CYC'], ['CYC', 'ARR'], ['ONS', 'ARR'], ['JET', 'ARR'],
  // Glenorchy
  ['GLE', 'PDS'], ['PDS', 'DRT'], ['GLE', 'HOR'],
  // the ski fields
  ['REM', 'ZQN'], ['COR', 'SWI'], ['CAR', 'WAN'],
  // day trips
  ['ZQN', 'CRO'], ['CRO', 'CLY'], ['CRO', 'WAN'], ['WAN', 'ROB'], ['WAN', 'MTC'], ['ZQN', 'TEA'], ['TEA', 'MIL'],
  ['MIL', 'MSF'], ['TEA', 'DOU'],
  // transport
  ['$ORB', 'BEA'], ['$ORB', 'ZQN'], ['$ORB', 'ARR'], ['$ORB', 'GON'], ['$ORB', 'ONS'], ['$WTX', 'BEA'],
  ['$WTX', 'STE'], ['$WTX', 'BRV'], ['$WTX', 'WAL'], ['$HEL', 'ZQN'], ['$HEL', 'MSF'], ['$HEL', 'MTC'],
  ['$HEL', 'ROB'], ['$HEL', 'PDS'], ['$COA', 'BEA'], ['$COA', 'TEA'], ['$COA', 'MIL'], ['$COA', 'WAN'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
