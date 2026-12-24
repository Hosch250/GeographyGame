// Queenstown destination deck (Grand Tour plan). City deck under New Zealand. Not balanced yet.
// Day trips leave from Queenstown Airport (ZQN), the Steamer Wharf for the lake, or the coach stops on Camp Street for Milford and Te Anau.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'QueenstownDeck',
  title: 'Queenstown',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 1.6 (mean 0.89, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  townAndLakefront: [
    ['GON', 'Skyline gondola', 0.5, 2],
    ['LUG', 'Skyline luge', 0.5, 2],
    ['FER', 'Fergburger', 0.5, 2],
    ['BEA', 'Queenstown beach', 0.5, 2],
    ['GAR', 'Queenstown Gardens disc golf', 0.5, 2],
    ['KIW', 'Kiwi Birdlife Park', 0.5, 2],
    ['STE', 'TSS Earnslaw steamship', 0.5, 2],
    ['WAL', 'Walter Peak farm dinner', 0.5, 1, 'pm'],
    ['ICE', 'Ice bar', 0.5, 1, 'pm'],
    ['SKY', 'Stargazing above the Skyline', 0.5, 1, 'pm'],
    ['FRK', 'Frankton Track', 0.5, 2],
    ['PUB', 'Pub crawl on Searle Lane', 0.5, 2],
    ['FRI', 'Frisbee golf in the Gardens', 0.5, 2],
    ['SHO', 'Shotover Street shops', 0.5, 2],
  ],
  adrenaline: [
    ['BUN', 'Kawarau Bridge bungy', 0.5, 2],
    ['NEV', 'Nevis Bungy', 0.5, 1],
    ['SWI', 'Shotover Canyon Swing', 0.5, 1],
    ['JET', 'Shotover Jet', 0.5, 2],
    ['SKD', 'Skydive over the Remarkables', 0.5, 1, 'am'],
    ['PAR', 'Paragliding off Bob\'s Peak', 0.5, 2],
    ['RAF', 'Shotover River rafting', 0.5, 1],
    ['ZIP', 'Ziptrek Ecotours', 0.5, 2],
    ['CAN', 'Canyoning in the Routeburn', 1, 2],
  ],
  hikes: [
    ['QHL', 'Queenstown Hill', 0.5, 1, 'am'],
    ['BPK', 'Ben Lomond', 1, 1],
    ['ROY', 'Roy\'s Peak', 1, 1],
    ['TMB', 'Tiki Trail', 0.5, 1],
    ['RRT', 'Routeburn Track day walk', 1, 1],
    ['MPK', 'Moke Lake loop', 0.5, 1],
    ['BRV', 'Bob\'s Cove', 0.5, 2],
    ['SUN', 'Sunshine Bay track', 0.5, 1],
    ['TWE', 'Twelve Mile Delta', 0.5, 1],
  ],
  arrowtown: [
    ['ARR', 'Arrowtown\'s main street', 0.5, 2],
    ['CHI', 'Chinese settlement', 0.5, 1],
    ['GPN', 'Gold panning', 0.5, 1],
    ['AUT', 'Arrowtown in autumn', 0.5, 1],
    ['LAK', 'Lakes District Museum', 0.5, 1],
    ['MIL2', 'Millbrook golf', 0.5, 1],
    ['SAW', 'Sawpit Gully trail', 0.5, 1],
  ],
  gibbstonAndTheKawarau: [
    ['GIB', 'Gibbston Valley wine tasting', 0.5, 1],
    ['CAV', 'Wine cave', 0.5, 1],
    ['CYC', 'Gibbston River Trail by bike', 0.5, 1],
    ['ONS', 'Onsen Hot Pools', 0.5, 1, 'pm'],
    ['KAW', 'Kawarau Gorge lookout', 0.5, 1],
    ['CHA', 'Chard Farm', 0.5, 1],
  ],
  glenorchy: [
    ['GLE', 'Glenorchy', 0.5, 1],
    ['PDS', 'Paradise and the Lord of the Rings sites', 1, 1],
    ['DRT', 'Dart River jet boat', 1, 1],
    ['HOR', 'Horse trekking', 0.5, 1],
    ['KIN', 'Kinloch', 0.5, 1],
    ['LAG', 'Glenorchy lagoon boardwalk', 0.5, 1],
  ],
  skiFields: [
    ['REM', 'The Remarkables', 1, 1],
    ['COR', 'Coronet Peak', 1, 1],
    ['CAR', 'Cardrona', 1, 1],
  ],
  dayTrips: [
    ['MIL', 'Milford Sound cruise', 1, 2],
    ['MSF', 'Milford Sound scenic flight', 0.5, 1],
    ['DOU', 'Doubtful Sound', 1, 2],
    ['TEA', 'Te Anau glowworm caves', 0.5, 1, 'pm'],
    ['WAN', 'Wanaka and That Wanaka Tree', 1, 2],
    ['ROB', 'Rob Roy Glacier', 1, 1],
    ['CRO', 'Cromwell fruit stalls', 0.5, 2],
    ['CLY', 'Clyde and the rail trail', 1, 2],
    ['MTC', 'Aoraki / Mount Cook', 1, 2],
    ['ZQN', 'Queenstown Airport', 0.5, 2],
  ],
  transport: [
    ['$OR1', 'Orbus 1 to Frankton', 0.5, 2],
    ['$OR2', 'Orbus to Arrowtown', 0.5, 1],
    ['$GON', 'Skyline gondola', 0.5, 1],
    ['$WTX', 'Water taxi on Lake Wakatipu', 0.5, 1],
    ['$EAR', 'TSS Earnslaw', 0.5, 2],
    ['$GLR', 'Glenorchy road shuttle', 0.5, 2],
    ['$SHU', 'Adventure shuttle', 0.5, 2],
    ['$GIB', 'Gibbston shuttle', 0.5, 1],
    ['$SKB', 'Ski bus', 0.5, 1],
    ['$FLD', 'Coach to Milford Sound', 0.5, 1],
    ['$WAN', 'Bus to Wanaka', 0.5, 1],
    ['$CEN', 'Intercity to Central Otago', 0.5, 1],
    ['$HEL', 'Scenic flight', 0.5, 1],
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
  
  // retune: transport lines and new links
  ['$OR1', 'townAndLakefront'], ['$OR1', 'ZQN'], ['$OR1', 'FRK'], ['$OR1', 'ONS'], ['$OR2', 'ZQN'], ['$OR2', 'arrowtown'], ['$GON', 'GON'],
  ['$GON', 'LUG'], ['$GON', 'PAR'], ['$GON', 'BPK'], ['$GON', 'TMB'], ['$GON', 'ZIP'], ['$WTX', 'BEA'], ['$WTX', 'STE'],
  ['$WTX', 'FRK'], ['$WTX', 'BRV'], ['$EAR', 'STE'], ['$EAR', 'WAL'], ['$GLR', 'SHO'], ['$GLR', 'SUN'], ['$GLR', 'TWE'],
  ['$GLR', 'MPK'], ['$GLR', 'BRV'], ['$GLR', 'glenorchy'], ['$SHU', 'SHO'], ['$SHU', 'adrenaline'], ['$GIB', 'SHO'], ['$GIB', 'gibbstonAndTheKawarau'],
  ['$GIB', 'BUN'], ['$SKB', 'SHO'], ['$SKB', 'skiFields'], ['$FLD', 'SHO'], ['$FLD', 'TEA'], ['$FLD', 'MIL'], ['$FLD', 'DOU'],
  ['$WAN', 'ARR'], ['$WAN', 'CRO'], ['$WAN', 'WAN'], ['$WAN', 'ROB'], ['$WAN', 'ROY'], ['$CEN', 'ZQN'], ['$CEN', 'CRO'],
  ['$CEN', 'CLY'], ['$CEN', 'MTC'], ['$HEL', 'ZQN'], ['$HEL', 'MSF'], ['$HEL', 'MTC'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
