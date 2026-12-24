// The Pantanal and Bonito destination deck (Grand Tour plan). Trip deck under Brazil. Not balanced yet.
// Campo Grande (CGR) is the hub of the southern Pantanal, with Bonito's clear rivers to the south-west; Cuiabá (CGB)
// is the gateway to the northern Pantanal down the Transpantaneira dirt road. Flights and buses join the two.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PantanalDeck',
  title: 'Pantanal',
  tripDays: 8,
  templateFullDays: 1,
  highlights: ['JAG', 'RDP', 'GRA', 'TPN', 'HYA', 'BRS'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.2 (mean 0.64, 0.0% of games stalled; 1,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  campoGrande: [
    ['CGR', 'Campo Grande Airport', 0.5, 2],
    ['BIO', 'Bioparque Pantanal', 0.5, 1],
    ['MCM', 'Mercadão Municipal', 0.5, 1],
    ['PNA', 'Parque das Nações Indígenas', 0.5, 1],
    ['SOB', 'Sobá at the Feira Central', 0.5, 1, 'pm'],
    ['MCI', 'Memorial of Indigenous Culture', 0.5, 1],
    ['MBA', 'Morada dos Baís', 0.5, 1],
  ],
  bonito: [
    ['BRS', 'Rio da Prata snorkel', 0.5, 2],
    ['RSU', 'Rio Sucuri', 0.5, 1],
    ['GLG', 'Gruta do Lago Azul', 0.5, 2],
    ['ABS', 'Abismo Anhumas', 0.5, 1, 'am'],
    ['BNA', 'Buraco das Araras', 0.5, 2],
    ['BNT', 'Bonito town', 0.5, 2],
    ['BPC', 'Balneário Municipal', 0.5, 2],
    ['ESF', 'Estância Mimosa waterfalls', 0.5, 2],
    ['BOT', 'Boca da Onça', 0.5, 2],
    ['PIX', 'Piraputanga at the Formoso', 0.5, 2],
    ['BDN', 'Dinner of pacu fish', 0.5, 1, 'pm'],
    ['AQN', 'Aquário Natural', 0.5, 2],
  ],
  southernPantanal: [
    ['RDP', 'Estrada Parque', 0.5, 2],
    ['CMB', 'Corumbá', 0.5, 2],
    ['PRT', 'Piranha fishing', 0.5, 2],
    ['HSR', 'Horseback safari', 0.5, 1, 'am'],
    ['NSF', 'Night safari', 0.5, 1, 'pm'],
    ['FZD', 'A Pantanal fazenda', 0.5, 2],
    ['CPB', 'Capybara meadows', 0.5, 2],
    ['TUI', 'Jabiru storks', 0.5, 2],
    ['CNO', 'Canoeing the Rio Negro', 0.5, 1],
    ['PDL', 'Passo do Lontra', 0.5, 2],
    ['MIR', 'Miranda town', 0.5, 2],
    ['CDP', 'Corumbá riverfront houses', 0.5, 2],
  ],
  northernPantanal: [
    ['CGB', 'Cuiabá Airport', 0.5, 2],
    ['TPN', 'Transpantaneira bridges', 0.5, 2],
    ['POC', 'Poconé', 0.5, 2],
    ['HYA', 'Hyacinth macaws', 0.5, 2],
    ['CUI', 'Cuiabá old town', 0.5, 2],
    ['GOT', 'Giant otters', 0.5, 2],
    ['PXM', 'Rio Pixaim boat trip', 0.5, 1],
    ['SNS', 'Sunset over the wetlands', 0.5, 1, 'pm'],
    ['PJF', 'Porto Jofre', 0.5, 2],
    ['ARS', 'Arsenal market, Cuiabá', 0.5, 1],
    ['ORL', 'Cuiabá riverside', 0.5, 1],
  ],
  dayTrips: [
    ['JAG', 'Jaguar boat safari at Porto Jofre', 1, 1],
    ['GRA', 'Chapada dos Guimarães', 1, 1],
    ['NBO', 'Nobres', 1, 1],
    ['SDO', 'Serra da Bodoquena', 1, 1],
    ['RMR', 'Rio Miranda lodge', 1, 1],
    ['CMV', 'Cruise from Corumbá', 1, 1],
    ['FAL', 'Fazenda San Francisco', 1, 1],
    ['JRD', 'Jardim and the Lagoa Misteriosa', 1, 1],
    ['PGR', 'Porto Morrinho', 1, 1],
    ['LMS', 'Lagoa Misteriosa dive', 1, 1],
    ['BJR', 'Bom Jardim snorkel', 1, 1],
  ],
  chapada: [
    ['VDN', 'Véu de Noiva falls', 0.5, 1],
    ['CDM', 'Chapada town square', 0.5, 1],
  ],
  nobres: [
    ['AQE', 'Aquário Encantado', 0.5, 1],
  ],
  miranda: [
    ['AQD', 'Aquidauana', 0.5, 1],
  ],
  border: [
    ['FCO', 'Forte Coimbra', 0.5, 1],
    ['PQJ', 'Puerto Quijarro', 0.5, 1],
  ],
  jardim: [
  ],
  amolar: [
    ['AMO', 'Serra do Amolar', 1, 1],
  ],
  bodoquena: [
    ['NAZ', 'Nascente Azul', 1, 1],
  ],
  transport: [
    ['$FLY', 'Domestic flight', 0.5, 1],
    ['$BCB', 'Bus to Bonito', 0.5, 2],
    ['$BCC', 'Bus to Corumbá', 0.5, 2],
    ['$EPQ', '4x4 on the Estrada Parque', 0.5, 1],
    ['$TPN', '4x4 down the Transpantaneira', 0.5, 1],
    ['$CUI', 'Bus to the Chapada and Nobres', 0.5, 1],
    ['$BJD', 'Bus to Jardim and Bodoquena', 0.5, 1],
    ['$CRU', 'River boat from Corumbá', 0.5, 1],
  ],
};

export const links = [
  // Campo Grande and Bonito
  ['CGR', 'BNT'], ['MCM', 'BNT'], ['CGR', 'FZD'], ['BIO', 'CPB'],
  // Bonito and the southern Pantanal
  ['BNT', 'FZD'], ['BNA', 'TUI'],
  // the north
  ['CGB', 'CGR'], ['CUI', 'MCM'],
  // day trips
  ['JAG', 'TPN'], ['JAG', 'HYA'], ['JAG', 'GOT'], ['GRA', 'CGB'], ['GRA', 'CUI'], ['NBO', 'CGB'], ['NBO', 'GRA'],
  ['SDO', 'BNT'], ['SDO', 'BOT'], ['SDO', 'ESF'], ['RMR', 'FZD'], ['RMR', 'CGR'], ['RMR', 'PRT'], ['CMV', 'CMB'],
  ['CMV', 'PGR'], ['FAL', 'CGR'], ['FAL', 'FZD'], ['FAL', 'RMR'], ['JRD', 'BRS'], ['JRD', 'BNA'], ['JRD', 'BNT'],
  ['PGR', 'RDP'], ['PGR', 'PRT'],
  // transport
  ['$FLY', 'CGR'], ['$FLY', 'CGB'], 
  // retune: transport lines and new links
  ['FAL', 'RMR'],
  // retune: transport lines and new links
  ['$BCB', 'campoGrande'], ['$BCB', 'bonito'], ['$BCC', 'campoGrande'], ['$BCC', 'MIR'], ['$BCC', 'RMR'], ['$BCC', 'CMB'], ['$EPQ', 'PDL'],
  ['$EPQ', 'RDP'], ['$EPQ', 'FZD'], ['$EPQ', 'CMB'], ['$TPN', 'CGB'], ['$TPN', 'POC'], ['$TPN', 'TPN'], ['$TPN', 'PJF'],
  ['$TPN', 'JAG'], ['$CUI', 'CGB'], ['$CUI', 'CUI'], ['$CUI', 'GRA'], ['$CUI', 'NBO'], ['$CUI', 'BJR'], ['$BJD', 'BNT'],
  ['$BJD', 'JRD'], ['$BJD', 'LMS'], ['$BJD', 'SDO'], ['$CRU', 'CMB'], ['$CRU', 'CMV'], ['$CRU', 'PGR'],
  // retune: transport lines and new links
  ['VDN', 'GRA'], ['CDM', 'GRA'], ['CDM', 'VDN'], ['$CUI', 'CDM'], ['AQE', 'NBO'], ['AQE', 'BJR'], ['AQD', 'MIR'],
  ['$BCC', 'AQD'], ['FCO', 'CMB'], ['PQJ', 'CMB'], ['$CRU', 'FCO'], 
  // retune: transport lines and new links
  ['$CRU', 'AMO'], ['$BJD', 'NAZ'],
];
// Links balance.mjs cut to make the deck hard enough (cut.mjs).
export const cuts = [
  ['JAG', 'SDO'], ['JAG', 'JRD'], ['JAG', 'LMS'], ['JAG', 'PGR'], ['JAG', 'RMR'], ['JAG', 'CMV'], ['JAG', 'FAL'], ['GRA', 'SDO'],
  ['GRA', 'JRD'], ['GRA', 'LMS'], ['GRA', 'PGR'], ['GRA', 'RMR'], ['GRA', 'CMV'], ['GRA', 'FAL'], ['NBO', 'SDO'], ['NBO', 'JRD'],
  ['NBO', 'LMS'], ['NBO', 'PGR'], ['NBO', 'RMR'], ['NBO', 'CMV'], ['NBO', 'FAL'], ['BJR', 'SDO'], ['BJR', 'JRD'], ['BJR', 'LMS'],
  ['BJR', 'PGR'], ['BJR', 'RMR'], ['BJR', 'CMV'], ['BJR', 'FAL'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts, cuts);
