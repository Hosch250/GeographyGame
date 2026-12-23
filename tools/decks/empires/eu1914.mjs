// Europe in 1914 empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A starting deck
// under Europe; it gives the visas for Vienna and St Petersburg.
// The states on the eve of the First World War. Austria-Hungary is split into its two halves and Bosnia, which it
// ruled jointly; Russia into Russia proper, Congress Poland and the Grand Duchy of Finland.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'Europe1914Deck', title: 'Europe in 1914', year: 1914, tileSet: 'Europe1914', summary: 'mean + 1 SD of reshuffles before a win is 1.8 (mean 0.74), 6 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players)' };

export const provinces = [
  ['UKG', 'United Kingdom', 1, 'London', 'the United Kingdom and Ireland'],
  ['FRC', 'France', 3, 'Paris', 'France'],
  ['SPN', 'Spain', 1, 'Madrid', 'Spain'],
  ['PTG', 'Portugal', 1, 'Lisbon', 'Portugal'],
  ['ANR', 'Andorra', 1, 'Andorra la Vella', 'Andorra'],
  ['MNC', 'Monaco', 1, 'Monaco', 'Monaco'],
  ['BLG', 'Belgium', 1, 'Brussels', 'Belgium'],
  ['NTH', 'Netherlands', 1, 'Amsterdam', 'the Netherlands'],
  ['LXB', 'Luxembourg', 1, 'Luxembourg', 'Luxembourg'],
  ['SWI', 'Switzerland', 1, 'Bern', 'Switzerland'],
  ['LCH', 'Liechtenstein', 1, 'Vaduz', 'Liechtenstein'],
  ['GER', 'German Empire', 3, 'Berlin', 'Germany, western Poland, Alsace-Lorraine and Kaliningrad'],
  ['OST', 'Austria (Cisleithania)', 3, 'Vienna', 'Austria, Czechia, southern Poland, western Ukraine, Slovenia and Dalmatia'],
  ['HNG', 'Hungary (Transleithania)', 2, 'Budapest', 'Hungary, Slovakia, Transylvania and Croatia'],
  ['BSN', 'Bosnia and Herzegovina', 1, 'Sarajevo', 'Bosnia and Herzegovina'],
  ['ITY', 'Italy', 2, 'Rome', 'Italy'],
  ['SMA', 'San Marino', 1, 'San Marino', 'San Marino'],
  ['DNM', 'Denmark', 1, 'Copenhagen', 'Denmark'],
  ['NRW', 'Norway', 1, 'Kristiania', 'Norway'],
  ['SWD', 'Sweden', 1, 'Stockholm', 'Sweden'],
  ['FNL', 'Grand Duchy of Finland', 1, 'Helsingfors', 'Finland'],
  ['RSE', 'Russian Empire', 3, 'St Petersburg', 'Russia, the Baltic states, Belarus, Ukraine and Moldova'],
  ['CPL', 'Congress Poland', 1, 'Warsaw', 'central and eastern Poland'],
  ['ROM', 'Romania', 2, 'Bucharest', 'Wallachia, Moldavia and Dobruja'],
  ['BUL', 'Bulgaria', 1, 'Sofia', 'Bulgaria'],
  ['SER', 'Serbia', 2, 'Belgrade', 'Serbia, Kosovo and North Macedonia'],
  ['MTG', 'Montenegro', 1, 'Cetinje', 'Montenegro'],
  ['ALN', 'Albania', 1, 'Durrës', 'Albania'],
  ['GRE', 'Greece', 1, 'Athens', 'Greece'],
  ['OTT', 'Ottoman Empire', 2, 'Constantinople', 'Turkey and the Middle East'],
];

export const borders = pairs(`
  UKG-FRC FRC-SPN FRC-ANR FRC-MNC FRC-ITY FRC-SWI FRC-GER FRC-LXB FRC-BLG SPN-PTG SPN-ANR BLG-LXB BLG-GER BLG-NTH NTH-GER
  LXB-GER SWI-GER SWI-OST SWI-LCH SWI-ITY LCH-OST GER-OST GER-DNM GER-RSE GER-CPL OST-ITY OST-HNG OST-BSN OST-MTG OST-CPL
  OST-RSE OST-ROM HNG-BSN HNG-SER HNG-ROM BSN-SER BSN-MTG ITY-SMA NRW-SWD NRW-RSE NRW-FNL SWD-FNL FNL-RSE RSE-CPL RSE-ROM
  RSE-OTT ROM-BUL ROM-SER BUL-SER BUL-GRE BUL-OTT SER-MTG SER-ALN SER-GRE MTG-ALN ALN-GRE GRE-OTT
`);

export const links = [
  ['$ATL', 'Atlantic Ocean', 1, ['UKG', 'FRC', 'SPN', 'PTG', 'NRW']],
  ['$NSE', 'North Sea', 1, ['UKG', 'FRC', 'BLG', 'NTH', 'GER', 'DNM', 'NRW']],
  ['$BAL', 'Baltic Sea', 1, ['GER', 'DNM', 'SWD', 'FNL', 'RSE']],
  ['$MED', 'Mediterranean Sea', 1, ['SPN', 'FRC', 'MNC', 'ITY', 'GRE', 'OTT']],
  ['$ADR', 'Adriatic Sea', 1, ['ITY', 'OST', 'MTG', 'ALN']],
  ['$BLK', 'Black Sea', 1, ['ROM', 'BUL', 'OTT', 'RSE']],
  ['$DAN', 'Danube', 1, ['GER', 'OST', 'HNG', 'SER', 'ROM', 'BUL']],
  ['$ORX', 'Orient Express', 1, ['FRC', 'GER', 'OST', 'HNG', 'SER', 'BUL', 'OTT']],
  ['$NRD', 'Nord Express', 1, ['FRC', 'BLG', 'GER', 'RSE']],
];
