// Tunis destination deck (Grand Tour plan). City deck under Tunisia. Not balanced yet.
// Day trips leave from the Bab Saadoun and Moncef Bey louage stations, Tunis Ville station for the trains south, or Tunis-Carthage Airport (TUN).
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'TunisDeck',
  title: 'Tunis',
  tripDays: 8,
  templateFullDays: 1,
  summary: 'mean + 1 SD of reshuffles before a win is 2.3 (mean 1.07, 0.1% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  medina: [
    ['MED', 'Medina of Tunis', 0.5, 2],
    ['ZIT', 'Zitouna Mosque', 0.5, 2],
    ['SOU', 'Souk el Attarine perfumes', 0.5, 2],
    ['CHE', 'Chechia hat makers', 0.5, 2],
    ['DAR', 'Dar Ben Abdallah', 0.5, 2],
    ['TOU', 'Tourbet el Bey', 0.5, 2],
    ['KAS', 'Kasbah Square', 0.5, 2],
    ['BAB', 'Bab el Bhar', 0.5, 2],
    ['ROO', 'Rooftop café over the medina', 0.5, 2],
    ['HAM', 'Hammam', 0.5, 2],
    ['MAL', 'Malouf music evening', 0.5, 2, 'pm'],
    ['BER', 'Souk el Berka', 0.5, 2],
    ['LAS', 'Dar Lasram', 0.5, 2],
    ['MAH', 'Sidi Mahrez mosque', 0.5, 2],
    ['SLI', 'Medersa Slimania', 0.5, 2],
    ['BSK', 'Bab Souika by night', 0.5, 2],
    ['TEA', 'Mint tea with pine nuts', 0.5, 2],
  ],
  villeNouvelle: [
    ['HAB', 'Avenue Habib Bourguiba', 0.5, 2],
    ['CAT', 'St Vincent de Paul Cathedral', 0.5, 2],
    ['THE', 'Municipal Theatre', 0.5, 1, 'pm'],
    ['CEN', 'Central Market', 0.5, 1, 'am'],
    ['BEL', 'Belvédère Park', 0.5, 2],
    ['BRI', 'Brik and lablabi', 0.5, 2],
    ['COU', 'Couscous lunch', 0.5, 2],
    ['ART', 'Art nouveau façades walk', 0.5, 2],
    ['CAF', 'Café de Paris', 0.5, 2],
    ['LAC', 'Lac de Tunis promenade', 0.5, 2],
    ['CDC', 'City of Culture', 0.5, 2],
    ['OJJ', 'Ojja', 0.5, 2],
    ['MAK', 'Makroudh', 0.5, 2],
  ],
  bardo: [
    ['BAR', 'Bardo Museum mosaics', 0.5, 1],
    ['KSA', 'Ksar Said palace', 0.5, 1],
  ],
  carthage: [
    ['CAR', 'Carthage ruins', 0.5, 2],
    ['BYR', 'Byrsa Hill', 0.5, 2],
    ['ANT', 'Antonine Baths', 0.5, 2],
    ['TOP', 'Tophet', 0.5, 1],
    ['PUN', 'Punic ports', 0.5, 2],
    ['AMP', 'Roman amphitheatre', 0.5, 2],
    ['VIL', 'Roman villas', 0.5, 2],
    ['CNM', 'Carthage National Museum', 0.5, 2],
    ['ACR', 'Acropolium', 0.5, 2],
    ['MLG', 'Malga cisterns', 0.5, 2],
    ['AMC', 'North Africa American Cemetery', 0.5, 2],
  ],
  coast: [
    ['SBS', 'Sidi Bou Said', 0.5, 1],
    ['CDN', 'Café des Nattes mint tea', 0.5, 1],
    ['LAM', 'La Marsa beach', 0.5, 1],
    ['GAM', 'Gammarth', 0.5, 1, 'pm'],
    ['GOU', 'La Goulette seafood', 0.5, 1, 'pm'],
    ['ENN', 'Ennejma Ezzahra palace', 0.5, 1],
    ['SAF', 'Saf-Saf café, La Marsa', 0.5, 1],
    ['RAO', 'Raoued beach', 0.5, 1],
    ['BAM', 'Bambalouni', 0.5, 1],
  ],
  dayTrips: [
    ['DOU', 'Dougga', 1, 2],
    ['BUL', 'Bulla Regia', 1, 2],
    ['ZAG', 'Zaghouan water temple', 1, 2],
    ['HAA', 'Hammamet', 1, 2],
    ['NAB', 'Nabeul pottery', 1, 2],
    ['KEL', 'Kelibia', 1, 2],
    ['BIZ', 'Bizerte', 1, 2],
    ['TAB', 'Tabarka', 1, 2],
    ['SOS', 'Sousse', 1, 2],
    ['MON', 'Monastir', 1, 2],
    ['ELJ', 'El Jem amphitheatre', 1, 2],
    ['KAI', 'Kairouan Great Mosque', 1, 2],
    ['TOZ', 'Tozeur oasis', 1, 2],
    ['CHG', 'Chott el Djerid', 1, 2],
    ['STW', 'Star Wars sets near Tozeur', 1, 2],
    ['MAT', 'Matmata cave homes', 1, 2],
    ['DJE', 'Djerba', 1, 2],
    ['DOZ', 'Douz Sahara camel ride', 1, 2],
    ['TUN', 'Tunis-Carthage Airport', 0.5, 1],
    ['SMD', 'Sousse medina', 0.5, 2],
    ['TZM', 'Tozeur\'s brick old town', 0.5, 2],
    ['HSK', 'Houmt Souk', 0.5, 1],
  ],
  capBon: [
    ['HMD', 'Hammamet medina', 0.5, 1],
    ['KRA', 'Kerkouane Punic town', 0.5, 1],
  ],
  north: [
    ['BOP', 'Bizerte old port', 0.5, 1],
    ['TST', 'Testour', 0.5, 1],
    ['TCP', 'Tabarka coral port', 0.5, 1],
  ],
  zaghouan: [
    ['ZGT', 'Zaghouan old town', 0.5, 1],
  ],
  kairouan: [
    ['KMD', 'Kairouan medina', 0.5, 1],
  ],
  sahel: [
    ['PEK', 'Port El Kantaoui', 0.5, 1],
    ['EJM', 'El Jem museum', 0.5, 1],
  ],
  jerid: [
    ['NEF', 'Nefta\'s Corbeille', 0.5, 1],
    ['DZM', 'Douz market', 0.5, 1],
  ],
  djerba: [
    ['GHR', 'El Ghriba synagogue', 0.5, 1],
  ],
  transport: [
    ['$TGM', 'TGM suburban train', 0.5, 2],
    ['$MET', 'Métro léger', 0.5, 1],
    ['$AIR', 'Taxi to the airport', 0.5, 1],
    ['$LCB', 'Louage to Cap Bon', 0.5, 2],
    ['$LNW', 'Louage north and west', 0.5, 2],
    ['$TRS', 'Train south down the coast', 0.5, 1],
    ['$KAI', 'Louage to Kairouan', 0.5, 1],
    ['$SAH', 'Tour into the Sahara', 0.5, 2],
    ['$DJB', 'Bus from Djerba to Matmata', 0.5, 1],
    ['$FLT', 'Domestic flight', 0.5, 1],
  ],
};

export const links = [
  // the medina
  ['MED', 'ZIT'], ['ZIT', 'SOU'], ['SOU', 'CHE'], ['CHE', 'KAS'], ['KAS', 'DAR'], ['DAR', 'TOU'], ['TOU', 'MED'],
  ['MED', 'BAB'], ['ROO', 'ZIT'], ['HAM', 'MED'], ['MAL', 'DAR'],
  // the Ville Nouvelle
  ['BAB', 'HAB'], ['HAB', 'CAT'], ['CAT', 'THE'], ['THE', 'HAB'], ['HAB', 'CEN'], ['CEN', 'BRI'], ['HAB', 'BEL'],
  ['COU', 'CEN'],
  // the Bardo
  ['KAS', 'BAR'],
  // Carthage
  ['CAR', 'BYR'], ['BYR', 'ANT'], ['ANT', 'TOP'], ['TOP', 'PUN'], ['BYR', 'AMP'], ['AMP', 'VIL'], ['VIL', 'CAR'],
  // the coast
  ['CAR', 'SBS'], ['SBS', 'CDN'], ['SBS', 'LAM'], ['LAM', 'GAM'], ['PUN', 'GOU'], ['GOU', 'HAB'], ['TUN', 'GOU'],
  // day trips
  ['BAR', 'DOU'], ['DOU', 'BUL'], ['BUL', 'TAB'], ['BIZ', 'GAM'], ['TUN', 'ZAG'], ['ZAG', 'HAA'], ['HAA', 'NAB'],
  ['NAB', 'KEL'], ['HAA', 'SOS'], ['SOS', 'MON'], ['SOS', 'ELJ'], ['SOS', 'KAI'], ['KAI', 'TOZ'], ['TOZ', 'CHG'],
  ['CHG', 'DOZ'], ['TOZ', 'STW'], ['DOZ', 'MAT'], ['MAT', 'DJE'],
  // transport
  // retune: transport lines and new links
  ['$TGM', 'BAB'], ['$TGM', 'GOU'], ['$TGM', 'carthage'], ['$TGM', 'SBS'], ['$TGM', 'LAM'], ['$TGM', 'GAM'], ['$MET', 'BAB'],
  ['$MET', 'HAB'], ['$MET', 'CEN'], ['$MET', 'BSK'], ['$MET', 'BAR'], ['$MET', 'KSA'], ['$AIR', 'TUN'], ['$AIR', 'HAB'],
  ['$AIR', 'LAC'], ['$AIR', 'CDC'], ['$LCB', 'CEN'], ['$LCB', 'HAA'], ['$LCB', 'NAB'], ['$LCB', 'KEL'], ['$LCB', 'ZAG'],
  ['$LNW', 'BSK'], ['$LNW', 'BIZ'], ['$LNW', 'TAB'], ['$LNW', 'DOU'], ['$LNW', 'BUL'], 
  // retune: transport lines and new links
  ['$TRS', 'HAB'], ['$TRS', 'SMD'], ['$TRS', 'SOS'], ['$TRS', 'MON'], ['$TRS', 'ELJ'], ['$KAI', 'SMD'], ['$KAI', 'KAI'],
  ['$SAH', 'TZM'], ['$SAH', 'TOZ'], ['$SAH', 'CHG'], ['$SAH', 'STW'], ['$SAH', 'DOZ'], ['$SAH', 'MAT'], ['$DJB', 'HSK'],
  ['$DJB', 'DJE'], ['$DJB', 'MAT'], ['$FLT', 'TUN'], ['$FLT', 'HSK'], ['$FLT', 'TZM'],
  // retune: transport lines and new links
  ['HMD', 'HAA'], ['HMD', 'NAB'], ['BOP', 'BIZ'], ['TST', 'DOU'], ['TST', 'BUL'], ['ZGT', 'ZAG'], ['KMD', 'KAI'],
  ['$LCB', 'HMD'], ['$LCB', 'ZGT'], ['$LNW', 'BOP'], ['$LNW', 'TST'], ['$KAI', 'KMD'],
  // retune: transport lines and new links
  ['PEK', 'SOS'], ['PEK', 'MON'], ['EJM', 'ELJ'], ['$TRS', 'PEK'], ['$TRS', 'EJM'], ['NEF', 'TOZ'], ['NEF', 'CHG'],
  ['NEF', 'STW'], ['DZM', 'DOZ'], ['DZM', 'CHG'], ['$SAH', 'NEF'], ['$SAH', 'DZM'], ['GHR', 'DJE'], ['$DJB', 'GHR'],
  ['KRA', 'KEL'], ['$LCB', 'KRA'], ['TCP', 'TAB'], ['$LNW', 'TCP'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['TOZ', 'DOU'], ['TOZ', 'BUL'], ['TOZ', 'ZAG'], ['TOZ', 'NAB'], ['TOZ', 'KEL'], ['TOZ', 'BIZ'], ['TOZ', 'TAB'], ['TOZ', 'HAA'],
  ['CHG', 'DOU'], ['CHG', 'BUL'], ['CHG', 'ZAG'], ['CHG', 'NAB'], ['CHG', 'KEL'], ['CHG', 'BIZ'], ['CHG', 'TAB'], ['CHG', 'HAA'],
  ['STW', 'DOU'], ['STW', 'BUL'], ['STW', 'ZAG'], ['STW', 'NAB'], ['STW', 'KEL'], ['STW', 'BIZ'], ['STW', 'TAB'], ['STW', 'HAA'],
  ['MAT', 'DOU'], ['MAT', 'BUL'], ['MAT', 'ZAG'], ['MAT', 'NAB'], ['MAT', 'KEL'], ['MAT', 'BIZ'], ['MAT', 'TAB'], ['MAT', 'HAA'],
  ['DJE', 'DOU'], ['DJE', 'BUL'], ['DJE', 'ZAG'], ['DJE', 'NAB'], ['DJE', 'KEL'], ['DJE', 'BIZ'], ['DJE', 'TAB'], ['DJE', 'HAA'],
  ['DOZ', 'DOU'], ['DOZ', 'BUL'], ['DOZ', 'ZAG'], ['DOZ', 'NAB'], ['DOZ', 'KEL'], ['DOZ', 'BIZ'], ['DOZ', 'TAB'], ['DOZ', 'HAA'],
  ['TAB', 'NAB'], ['TAB', 'KEL'], ['TAB', 'SOS'], ['TAB', 'MON'], ['TAB', 'ELJ'], ['BUL', 'NAB'], ['BUL', 'KEL'], ['BUL', 'SOS'],
  ['BUL', 'MON'], ['BUL', 'ELJ'], ['GOU', 'SBS'], ['GOU', 'CDN'], ['GOU', 'LAM'], ['GOU', 'GAM'], ['GOU', 'SAF'], ['GOU', 'RAO'],
  ['GOU', 'BAM'], ['GOU', 'ENN'], ['RAO', 'SBS'], ['RAO', 'CDN'], ['RAO', 'ENN'], ['RAO', 'BAM'], ['RAO', 'LAM'], ['LAC', 'MED'],
  ['LAC', 'ZIT'], ['LAC', 'SOU'], ['LAC', 'CHE'], ['LAC', 'DAR'], ['LAC', 'TOU'], ['LAC', 'KAS'], ['LAC', 'BAB'], ['LAC', 'ROO'],
  ['LAC', 'HAM'], ['LAC', 'MAL'], ['LAC', 'BER'], ['LAC', 'LAS'], ['LAC', 'MAH'], ['LAC', 'SLI'], ['LAC', 'BSK'], ['LAC', 'TEA'],
  ['CDC', 'MED'], ['CDC', 'ZIT'], ['CDC', 'SOU'], ['CDC', 'CHE'], ['CDC', 'DAR'], ['CDC', 'TOU'], ['CDC', 'KAS'], ['CDC', 'BAB'],
  ['CDC', 'ROO'], ['CDC', 'HAM'], ['CDC', 'MAL'], ['CDC', 'BER'], ['CDC', 'LAS'], ['CDC', 'MAH'], ['CDC', 'SLI'], ['CDC', 'BSK'],
  ['CDC', 'TEA'], ['TOP', 'ACR'], ['TOP', 'MLG'], ['TOP', 'AMC'], ['TOP', 'AMP'], ['PUN', 'ACR'], ['PUN', 'MLG'], ['PUN', 'AMC'],
  ['PUN', 'AMP'], ['TUN', 'DOU'], ['TUN', 'BUL'], ['TUN', 'ZAG'], ['TUN', 'HAA'], ['TUN', 'NAB'], ['TUN', 'KEL'], ['TUN', 'BIZ'],
  ['TUN', 'TAB'], ['TUN', 'SOS'], ['TUN', 'MON'], ['TUN', 'ELJ'], ['TUN', 'KAI'], ['TUN', 'TOZ'], ['TUN', 'CHG'], ['TUN', 'STW'],
  ['TUN', 'MAT'], ['TUN', 'DJE'], ['TUN', 'DOZ'], ['SMD', 'DOU'], ['SMD', 'BUL'], ['SMD', 'ZAG'], ['SMD', 'HAA'], ['SMD', 'NAB'],
  ['SMD', 'KEL'], ['SMD', 'BIZ'], ['SMD', 'TAB'], ['SMD', 'TOZ'], ['SMD', 'CHG'], ['SMD', 'STW'], ['SMD', 'MAT'], ['SMD', 'DJE'],
  ['SMD', 'DOZ'], ['TZM', 'DOU'], ['TZM', 'BUL'], ['TZM', 'ZAG'], ['TZM', 'HAA'], ['TZM', 'NAB'], ['TZM', 'KEL'], ['TZM', 'BIZ'],
  ['TZM', 'TAB'], ['TZM', 'SOS'], ['TZM', 'MON'], ['TZM', 'ELJ'], ['TZM', 'KAI'], ['TZM', 'MAT'], ['TZM', 'DJE'], ['HSK', 'DOU'],
  ['HSK', 'BUL'], ['HSK', 'ZAG'], ['HSK', 'HAA'], ['HSK', 'NAB'], ['HSK', 'KEL'], ['HSK', 'BIZ'], ['HSK', 'TAB'], ['HSK', 'SOS'],
  ['HSK', 'MON'], ['HSK', 'ELJ'], ['HSK', 'KAI'], ['HSK', 'TOZ'], ['HSK', 'CHG'], ['HSK', 'STW'], ['HSK', 'DOZ'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
