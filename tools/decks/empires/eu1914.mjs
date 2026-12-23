// Europe in 1914 empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A starting deck
// under Europe; it gives the visas for Vienna and St Petersburg.
// The states on the eve of the First World War. The great powers are split into their largest parts: Austria-Hungary
// into Austria, the Bohemian lands, Galicia, Hungary, Croatia-Slavonia and Bosnia, which it ruled jointly; Germany
// into Prussia and the rest, Bavaria and Alsace-Lorraine; Russia into Russia proper, the Baltic governorates, Congress
// Poland and the Grand Duchy of Finland; the United Kingdom into Great Britain and Ireland. Iceland, Gibraltar and
// Malta were ruled from Copenhagen and London.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'Europe1914Deck', title: 'Europe in 1914', year: 1914, tileSet: 'Europe1914', summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.74), 1 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 8 of 49 tiles have 2 copies' };

export const provinces = [
  ['UKG', 'United Kingdom', 1, 'London', 'Great Britain'],
  ['ERN', 'Ireland', 1, 'Dublin', 'Ireland and Northern Ireland', 'Part of the United Kingdom. Home Rule passed in September 1914, then was put off for the war.'],
  ['ICL', 'Iceland', 1, 'Reykjavík', 'Iceland', 'Ruled from Copenhagen, with home rule since 1904.'],
  ['GBT', 'Gibraltar', 1, 'Gibraltar', 'Gibraltar', 'A British fortress at the mouth of the Mediterranean.'],
  ['FRC', 'France', 2, 'Paris', 'France'],
  ['SPN', 'Spain', 1, 'Madrid', 'Spain'],
  ['PTG', 'Portugal', 1, 'Lisbon', 'Portugal'],
  ['ANR', 'Andorra', 1, 'Andorra la Vella', 'Andorra'],
  ['MNC', 'Monaco', 1, 'Monaco', 'Monaco'],
  ['BLG', 'Belgium', 1, 'Brussels', 'Belgium'],
  ['NTH', 'Netherlands', 1, 'Amsterdam', 'the Netherlands'],
  ['LXB', 'Luxembourg', 1, 'Luxembourg', 'Luxembourg'],
  ['SWI', 'Switzerland', 1, 'Bern', 'Switzerland'],
  ['LCH', 'Liechtenstein', 1, 'Vaduz', 'Liechtenstein'],
  ['GER', 'German Empire', 2, 'Berlin', 'Germany, western Poland and Kaliningrad'],
  ['BAV', 'Kingdom of Bavaria', 1, 'Munich', 'Bavaria and the Palatinate, Germany', 'A kingdom inside the German Empire, with its own king and, in peacetime, its own army.'],
  ['ALS', 'Alsace-Lorraine', 1, 'Strasbourg', 'Alsace and Moselle, France', 'Taken from France in 1871 and ruled from Berlin as an imperial territory.'],
  ['OST', 'Austria', 2, 'Vienna', 'Austria, Slovenia, Istria and Dalmatia'],
  ['BHM', 'The Bohemian lands', 1, 'Prague', 'Czechia', 'Bohemia, Moravia and Silesia: Austrian crown lands, and the industrial heart of the empire.'],
  ['GAL', 'Galicia and Bukovina', 1, 'Lemberg', 'southern Poland and western Ukraine', 'Austria\'s frontier with Russia, where the first great battles in the east were fought in 1914.'],
  ['HNG', 'Hungary', 1, 'Budapest', 'Hungary, Slovakia, Transylvania and Vojvodina'],
  ['CRT', 'Croatia-Slavonia', 1, 'Zagreb', 'Croatia', 'A kingdom under the Hungarian crown, with its own diet.'],
  ['BSN', 'Bosnia and Herzegovina', 1, 'Sarajevo', 'Bosnia and Herzegovina'],
  ['ITY', 'Italy', 1, 'Rome', 'Italy'],
  ['MLA', 'Malta', 1, 'Valletta', 'Malta', 'A British colony and the Royal Navy\'s Mediterranean base.'],
  ['SMA', 'San Marino', 1, 'San Marino', 'San Marino'],
  ['DNM', 'Denmark', 1, 'Copenhagen', 'Denmark'],
  ['NRW', 'Norway', 1, 'Kristiania', 'Norway'],
  ['SWD', 'Sweden', 1, 'Stockholm', 'Sweden'],
  ['FNL', 'Grand Duchy of Finland', 1, 'Helsingfors', 'Finland'],
  ['RSE', 'Russian Empire', 2, 'St Petersburg', 'Russia, Lithuania, Belarus, Ukraine and Moldova'],
  ['BLT', 'The Baltic governorates', 1, 'Riga', 'Estonia and Latvia', 'Estland, Livland and Courland: Russian provinces whose landowners were mostly Baltic Germans.'],
  ['CPL', 'Congress Poland', 1, 'Warsaw', 'central and eastern Poland'],
  ['ROM', 'Romania', 1, 'Bucharest', 'Wallachia, Moldavia and Dobruja'],
  ['BUL', 'Bulgaria', 1, 'Sofia', 'Bulgaria'],
  ['SER', 'Serbia', 2, 'Belgrade', 'Serbia, Kosovo and North Macedonia'],
  ['MTG', 'Montenegro', 1, 'Cetinje', 'Montenegro'],
  ['ALN', 'Albania', 1, 'Durrës', 'Albania'],
  ['GRE', 'Greece', 1, 'Athens', 'Greece'],
  ['OTT', 'Ottoman Empire', 1, 'Constantinople', 'Turkey and the Middle East'],
];

export const borders = pairs(`
  UKG-FRC UKG-ERN FRC-SPN FRC-ANR FRC-MNC FRC-ITY FRC-SWI FRC-ALS FRC-LXB FRC-BLG SPN-PTG SPN-ANR SPN-GBT BLG-LXB BLG-GER
  BLG-NTH NTH-GER LXB-GER LXB-ALS ALS-GER ALS-BAV ALS-SWI SWI-GER SWI-BAV SWI-OST SWI-LCH SWI-ITY LCH-OST GER-BAV GER-BHM
  GER-GAL GER-DNM GER-RSE GER-BLT GER-CPL BAV-BHM BAV-OST OST-BHM OST-ITY OST-HNG OST-CRT OST-BSN OST-MTG BHM-HNG BHM-GAL
  GAL-HNG GAL-CPL GAL-RSE GAL-ROM HNG-CRT HNG-SER HNG-ROM CRT-BSN CRT-SER BSN-SER BSN-MTG ITY-SMA ITY-MLA RSE-BLT NRW-SWD NRW-RSE NRW-FNL SWD-FNL FNL-RSE RSE-CPL RSE-ROM
  RSE-OTT ROM-BUL ROM-SER BUL-SER BUL-GRE BUL-OTT SER-MTG SER-ALN SER-GRE MTG-ALN ALN-GRE GRE-OTT
`);

export const links = [
  ['$ATL', 'Atlantic Ocean', 2, ['ICL', 'UKG', 'ERN', 'FRC', 'SPN', 'PTG', 'GBT', 'NRW']],
  ['$NSE', 'North Sea', 1, ['UKG', 'FRC', 'BLG', 'NTH', 'GER', 'DNM', 'NRW']],
  ['$BAL', 'Baltic Sea', 1, ['GER', 'DNM', 'SWD', 'FNL', 'RSE', 'BLT']],
  ['$MED', 'Mediterranean Sea', 2, ['GBT', 'SPN', 'FRC', 'MNC', 'ITY', 'MLA', 'GRE', 'OTT']],
  ['$ADR', 'Adriatic Sea', 1, ['ITY', 'OST', 'CRT', 'MTG', 'ALN']],
  ['$BLK', 'Black Sea', 1, ['ROM', 'BUL', 'OTT', 'RSE']],
  ['$DAN', 'Danube', 1, ['GER', 'BAV', 'OST', 'HNG', 'SER', 'ROM', 'BUL']],
  ['$ORX', 'Orient Express', 2, ['FRC', 'ALS', 'GER', 'BAV', 'OST', 'HNG', 'SER', 'BUL', 'OTT']],
  ['$NRD', 'Nord Express', 1, ['FRC', 'BLG', 'GER', 'RSE']],
];
