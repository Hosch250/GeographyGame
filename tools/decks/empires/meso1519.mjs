// Mesoamerica in 1519 empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under North America; it gives the visa for Tenochtitlan.
// The Aztec Triple Alliance the year Cortés landed: its tributary provinces as the Codex Mendoza lists them, and the
// states it never conquered (Tlaxcala, the Tarascans, Metztitlan, Yopitzinco and the Maya and Zapotec kingdoms).
// Province borders are reconstructed from the towns each paid tribute from and are approximate.
// Source: the Codex Mendoza (about 1541), tribute section; Berdan and Anawalt's edition and maps.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'Mesoamerica1519Deck', title: 'Mesoamerica in 1519', year: 1519, tileSet: 'Mesoamerica1519', summary: 'mean + 1 SD of reshuffles before a win is 1.3 (mean 0.74), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 6 of 58 tiles have 2 copies' };

export const provinces = [
  // The Valley of Mexico
  ['TNC', 'Tenochtitlan', 1, 'Tenochtitlan', 'Mexico City'],
  ['TXC', 'Texcoco', 1, 'Texcoco', 'Texcoco, State of Mexico'],
  ['TLP', 'Tlacopan', 1, 'Tlacopan', 'Tacuba, Mexico City'],
  ['CLO', 'Chalco', 2, 'Chalco', 'Chalco, State of Mexico'],
  ['XLT', 'Xilotepec', 1, 'Xilotepec', 'northern State of Mexico'],
  ['ACL', 'Acolman', 1, 'Acolman', 'Teotihuacan valley'],
  // The Codex Mendoza provinces
  ['ATN', 'Atotonilco', 1, 'Atotonilco', 'Hidalgo'],
  ['AXO', 'Axocopan', 1, 'Axocopan', 'the Mezquital valley, Hidalgo'],
  ['HXP', 'Hueypochtlan', 1, 'Hueypochtlan', 'northern State of Mexico'],
  ['CQT', 'Cuahuacan', 1, 'Cuahuacan', 'western State of Mexico'],
  ['TLC', 'Toluca', 1, 'Tollocan', 'the Toluca valley'],
  ['OCU', 'Ocuilan', 1, 'Ocuilan', 'southern State of Mexico'],
  ['MLN', 'Malinalco', 1, 'Malinalco', 'Malinalco'],
  ['TPT', 'Tlachco', 1, 'Tlachco', 'Taxco, Guerrero'],
  ['QHN', 'Cuauhnahuac', 1, 'Cuauhnahuac', 'Cuernavaca, Morelos'],
  ['HXT', 'Huaxtepec', 1, 'Huaxtepec', 'eastern Morelos'],
  ['TPA', 'Tepequacuilco', 1, 'Tepequacuilco', 'central Guerrero'],
  ['TLA', 'Tlapan', 2, 'Tlapan', 'eastern Guerrero'],
  ['CHP', 'Cihuatlan', 1, 'Cihuatlan', 'the Pacific coast of Guerrero'],
  ['TPC', 'Tepeacac', 1, 'Tepeacac', 'Tepeaca, Puebla'],
  ['CXT', 'Coixtlahuaca', 1, 'Coixtlahuaca', 'the Mixteca Alta, Oaxaca'],
  ['YCT', 'Yoaltepec', 1, 'Yoaltepec', 'the Mixteca Baja, Oaxaca'],
  ['COY', 'Coyolapan', 1, 'Coyolapan', 'the valley of Oaxaca'],
  ['TCH', 'Tlachquiauhco', 1, 'Tlachquiauhco', 'Tlaxiaco, Oaxaca'],
  ['TXT', 'Tochtepec', 2, 'Tochtepec', 'the Papaloapan basin, Oaxaca and Veracruz'],
  ['CTL', 'Cuetlaxtlan', 1, 'Cuetlaxtlan', 'central Veracruz'],
  ['QHT', 'Quauhtochco', 1, 'Quauhtochco', 'Huatusco, Veracruz'],
  ['TZC', 'Tuxpan', 1, 'Tochpan', 'Tuxpan, Veracruz'],
  ['ATL', 'Atlan', 1, 'Atlan', 'northern Puebla'],
  ['TZP', 'Tlatlauhquitepec', 1, 'Tlatlauhquitepec', 'the Sierra Norte de Puebla'],
  ['XCP', 'Oxitipan', 1, 'Oxitipan', 'the Huasteca, San Luis Potosí'],
  ['XCN', 'Xoconochco', 1, 'Xoconochco', 'the Soconusco cacao coast, Chiapas'],
  ['TLL', 'Tlalcozauhtitlan', 1, 'Tlalcozauhtitlan', 'the upper Balsas, Guerrero'],
  ['QHC', 'Quiauhteopan', 1, 'Quiauhteopan', 'the Balsas, Guerrero and Puebla'],
  ['XLP', 'Xalapa', 1, 'Xalapa', 'Xalapa, Veracruz'],
  // Independent states
  ['TLX', 'Tlaxcala', 1, 'Tlaxcala', 'Tlaxcala, enemy of the Aztecs'],
  ['HXZ', 'Huexotzinco', 1, 'Huexotzinco', 'western Puebla'],
  ['CHO', 'Cholula', 1, 'Cholula', 'Cholula, Puebla'],
  ['TZN', 'Tzintzuntzan', 1, 'Tzintzuntzan', 'Michoacán, the Purépecha kingdom'],
  ['MTZ', 'Metztitlan', 1, 'Metztitlan', 'northern Hidalgo'],
  ['YPZ', 'Yopitzinco', 1, '', 'the coast round Acapulco', 'An independent coastal people the Aztecs never conquered.'],
  ['TTP', 'Tututepec', 1, 'Tututepec', 'the Mixtec coast, Oaxaca'],
  ['TEH', 'Tehuantepec', 2, 'Tehuantepec', 'the Zapotec isthmus'],
  ['CTN', 'The Chontal lands', 1, 'Potonchan', 'Tabasco'],
  ['XCL', 'Xicalanco', 1, 'Xicalanco', 'the Laguna de Términos, Campeche'],
  ['MYP', 'Mayapan lands', 1, 'Mani', 'western Yucatán'],
  ['ECB', 'Chikinchel', 1, '', 'northern Yucatán', 'A Maya province of northern Yucatán, rich in salt.'],
  ['CHT', 'Chetumal', 1, 'Chetumal', 'southern Quintana Roo'],
  ['ITZ', 'Itza', 1, 'Nojpetén', 'the Petén, Guatemala'],
  ['KCH', 'Kʼicheʼ', 1, 'Qʼumarkaj', 'highland Guatemala'],
  ['KAQ', 'Kaqchikel', 1, 'Iximche', 'highland Guatemala'],
  ['CHI', 'Chiapa', 1, 'Chiapa', 'central Chiapas'],
  ['CHC', 'Chichimeca lands', 1, '', 'the dry north beyond the frontier', 'Nomadic peoples of the north, beyond settled Mesoamerica.'],
];

export const borders = pairs(`
  TNC-TXC TNC-TLP TNC-CLO TNC-ACL TXC-ACL TXC-CLO TXC-TLX TXC-HXZ TLP-XLT TLP-CQT TLP-TLC TLP-HXP ACL-HXP ACL-ATN CLO-HXZ
  CLO-QHN CLO-HXT XLT-AXO XLT-CQT XLT-CHC XLT-TZN AXO-HXP AXO-ATN AXO-MTZ AXO-CHC ATN-MTZ ATN-TZP ATN-ATL CQT-TLC CQT-TZN
  TLC-OCU TLC-MLN TLC-TZN OCU-MLN OCU-QHN OCU-TPT MLN-TPT TPT-QHN TPT-TPA TPT-TZN QHN-HXT QHN-TPA HXT-CHO HXT-TLL TPA-TLL
  TPA-CHP TPA-YPZ TPA-TLA CHP-TZN CHP-YPZ TLA-TLL TLA-QHC TLA-YCT TLA-YPZ TLA-TTP TLL-QHC QHC-TPC QHC-YCT HXZ-CHO HXZ-TLX
  CHO-TLX CHO-TPC TLX-TPC TLX-TZP TLX-XLP TPC-CXT TPC-YCT TPC-QHT CXT-YCT CXT-COY CXT-TCH CXT-TXT YCT-TCH TCH-COY TCH-TTP
  COY-TTP COY-TEH COY-TXT TXT-CTL TXT-QHT TXT-CTN TXT-TEH CTL-QHT CTL-XLP QHT-XLP XLP-TZP TZP-ATL ATL-TZC TZC-XCP XCP-MTZ
  XCP-CHC MTZ-ATL TEH-XCN TEH-CHI TEH-CTN XCN-KCH XCN-CHI CTN-XCL CTN-CHI XCL-MYP XCL-ITZ MYP-ECB MYP-CHT ECB-CHT CHT-ITZ
  ITZ-KCH ITZ-CHI KCH-KAQ CHI-KCH TTP-TEH
`);

export const links = [
  ['$TXL', 'Lake Texcoco', 1, ['TNC', 'TXC', 'TLP', 'CLO', 'ACL']],
  ['$GLF', 'Gulf coast', 2, ['XCP', 'TZC', 'XLP', 'CTL', 'TXT', 'CTN', 'XCL', 'MYP']],
  ['$PAC', 'Pacific coast', 2, ['TZN', 'CHP', 'YPZ', 'TTP', 'TEH', 'XCN']],
  ['$CRB', 'Caribbean canoe route', 1, ['ECB', 'CHT', 'ITZ']],
  ['$PCH', 'The pochteca road', 1, ['TNC', 'TXT', 'TEH', 'XCN', 'XCL']],
];
