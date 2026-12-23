// The Pantanal and Bonito destination deck (Grand Tour plan). Trip deck under Brazil. Not balanced yet.
// Campo Grande (CGR) is the hub of the southern Pantanal, with Bonito's clear rivers to the south-west; Cuiabá (CGB)
// is the gateway to the northern Pantanal down the Transpantaneira dirt road. Flights and buses join the two.
import { makeDeck } from './lib.mjs';

export const meta = {
  className: 'PantanalDeck',
  title: 'Pantanal',
  tripDays: 8,
  templateFullDays: 2,
  highlights: ['JAG', 'RDP', 'GRA', 'TPN', 'HYA', 'BRS'],
  summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.75, 0.0% of games stalled; 2,000 games, seed 11, set-aside-first deal, AM/PM slots)',
};

export const areas = {
  campoGrande: [
    ['CGR', 'Campo Grande Airport', 0.5, 2],
    ['BIO', 'Bioparque Pantanal', 0.5, 2],
    ['MCM', 'Mercadão Municipal', 0.5, 2],
    ['PNA', 'Parque das Nações Indígenas', 0.5, 2],
    ['SOB', 'Sobá at the Feira Central', 0.5, 2, 'pm'],
  ],
  bonito: [
    ['BRS', 'Rio da Prata snorkel', 0.5, 2],
    ['RSU', 'Rio Sucuri', 0.5, 2],
    ['GLG', 'Gruta do Lago Azul', 0.5, 2],
    ['ABS', 'Abismo Anhumas', 0.5, 2, 'am'],
    ['BNA', 'Buraco das Araras', 0.5, 2],
    ['BNT', 'Bonito town', 0.5, 3],
    ['BPC', 'Balneário Municipal', 0.5, 2],
    ['ESF', 'Estância Mimosa waterfalls', 0.5, 2],
    ['BOT', 'Boca da Onça', 0.5, 2],
    ['PIX', 'Piraputanga at the Formoso', 0.5, 2],
    ['BDN', 'Dinner of pacu fish', 0.5, 2, 'pm'],
  ],
  southernPantanal: [
    ['RDP', 'Estrada Parque', 0.5, 2],
    ['CMB', 'Corumbá', 0.5, 2],
    ['PRT', 'Piranha fishing', 0.5, 2],
    ['HSR', 'Horseback safari', 0.5, 2, 'am'],
    ['NSF', 'Night safari', 0.5, 2, 'pm'],
    ['FZD', 'A Pantanal fazenda', 0.5, 2],
    ['CPB', 'Capybara meadows', 0.5, 2],
    ['TUI', 'Jabiru storks', 0.5, 2],
    ['CNO', 'Canoeing the Rio Negro', 0.5, 2],
  ],
  northernPantanal: [
    ['CGB', 'Cuiabá Airport', 0.5, 2],
    ['TPN', 'Transpantaneira bridges', 0.5, 2],
    ['POC', 'Poconé', 0.5, 2],
    ['HYA', 'Hyacinth macaws', 0.5, 2],
    ['CUI', 'Cuiabá old town', 0.5, 2],
    ['GOT', 'Giant otters', 0.5, 2],
    ['PXM', 'Rio Pixaim boat trip', 0.5, 2],
    ['SNS', 'Sunset over the wetlands', 0.5, 2, 'pm'],
  ],
  dayTrips: [
    ['JAG', 'Jaguar boat safari at Porto Jofre', 1, 2],
    ['GRA', 'Chapada dos Guimarães', 1, 2],
    ['NBO', 'Nobres', 1, 2],
    ['SDO', 'Serra da Bodoquena', 1, 2],
    ['RMR', 'Rio Miranda lodge', 1, 2],
    ['CMV', 'Cruise from Corumbá', 1, 2],
    ['FAL', 'Fazenda San Francisco', 1, 2],
    ['JRD', 'Jardim and the Lagoa Misteriosa', 1, 2],
    ['PGR', 'Porto Morrinho', 1, 2],
  ],
  transport: [
    ['$BUS', 'Long-distance bus', 0.5, 2],
    ['$FLY', 'Domestic flight', 0.5, 2],
    ['$4X4', 'Safari truck', 0.5, 2],
    ['$TRF', 'Transfer van', 0.5, 2],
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
  ['$BUS', 'CGR'], ['$BUS', 'BNT'], ['$BUS', 'CMB'], ['$BUS', 'CGB'], ['$FLY', 'CGR'], ['$FLY', 'CGB'], ['$4X4', 'RDP'],
  ['$4X4', 'TPN'], ['$4X4', 'FZD'], ['$4X4', 'POC'], ['$TRF', 'CGR'], ['$TRF', 'CGB'], ['$TRF', 'BNT'], ['$TRF', 'FZD'],
];

export const buildDeck = (counts) => makeDeck(areas, links, counts);
