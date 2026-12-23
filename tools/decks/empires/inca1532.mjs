// The Inca Empire (1532) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md). A
// starting deck under South America; it gives the visas for Cusco and the Qhapaq Ñan.
// Tawantinsuyu, "the four parts together", the year Pizarro reached Cajamarca: Cusco and the four suyus (Chinchaysuyu,
// Antisuyu, Collasuyu and Cuntisuyu), each split into the provinces the chroniclers name, mostly the peoples the Incas
// conquered. Province borders are reconstructed and approximate.
// Sources: Cieza de León, Crónica del Perú (1553); Guaman Poma (about 1615); the Inca road survey.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'IncaEmpireDeck', title: 'The Inca Empire', year: 1532, tileSet: 'IncaEmpire', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.76), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 10 of 53 tiles have 2 copies' };

export const provinces = [
  // Cusco
  ['CUZ', 'Cusco', 2, 'Cusco', 'Cusco, Peru'],
  ['SVL', 'The Sacred Valley', 1, 'Ollantaytambo', 'the Urubamba valley, Peru'],
  // Chinchaysuyu, the north-west
  ['ABN', 'Abancay', 1, 'Curamba', 'Apurímac, Peru'],
  ['ADH', 'Andahuaylas', 1, 'Andahuaylas', 'the Chanka lands, Peru'],
  ['VLC', 'Vilcas', 1, 'Vilcashuamán', 'Ayacucho, Peru'],
  ['JAU', 'Jauja', 1, 'Hatun Xauxa', 'the Mantaro valley, Peru'],
  ['TRM', 'Tarma', 1, 'Tarma', 'Junín, Peru'],
  ['PUM', 'Pumpu', 1, 'Pumpu', 'Lake Junín, Peru'],
  ['HNU', 'Huánuco', 1, 'Huánuco Pampa', 'Huánuco, Peru'],
  ['CNC', 'Conchucos', 1, '', 'Áncash, Peru', 'Highland valleys east of the Cordillera Blanca.'],
  ['HYL', 'Huaylas', 1, '', 'the Callejón de Huaylas, Peru', 'The valley below the Cordillera Blanca, Peru\'s highest peaks.'],
  ['CJM', 'Cajamarca', 2, 'Cajamarca', 'Cajamarca, Peru'],
  ['CHP', 'Chachapoyas', 1, 'Cochabamba (Chachapoyas)', 'Amazonas, Peru'],
  ['CHM', 'Chimor', 1, 'Chan Chan', 'the north coast, round Trujillo'],
  ['LMB', 'Lambayeque', 1, 'Túcume', 'Lambayeque, Peru'],
  ['TMB', 'Tumbes', 2, 'Tumbes', 'Tumbes, Peru'],
  ['PCM', 'Pachacamac', 2, 'Pachacamac', 'the central coast, round Lima'],
  ['CNH', 'Chincha', 1, 'Chincha', 'Chincha, Peru'],
  ['NZC', 'Nazca', 1, '', 'Ica and Nazca, Peru', 'The desert coast where the Nazca lines had been drawn over a thousand years before.'],
  ['TMP', 'Tumipampa', 1, 'Tumipampa', 'Cuenca, Ecuador'],
  ['QIT', 'Quito', 1, 'Quito', 'Quito, Ecuador'],
  ['CRA', 'Cañar', 1, 'Ingapirca', 'Cañar, Ecuador'],
  ['PRH', 'Puruhá', 1, 'Riobamba', 'Chimborazo, Ecuador'],
  ['CRN', 'Caranqui', 1, 'Caranqui', 'Imbabura, Ecuador'],
  ['PAS', 'The Pasto frontier', 1, '', 'the far north, Ecuador and Colombia', 'The northern frontier, where Huayna Capac\'s conquests stopped.'],
  ['PNA', 'Puná and the coast', 1, '', 'the Gulf of Guayaquil, Ecuador', 'The island of Puná, whose people fought the Inca and then the Spanish.'],
  ['PYT', 'Huancabamba', 1, 'Huancabamba', 'Piura highlands, Peru'],
  // Antisuyu, the north-east
  ['VLB', 'Vilcabamba', 1, 'Vitcos', 'the forest edge west of Cusco'],
  ['PCT', 'Paucartambo', 1, 'Paucartambo', 'Paucartambo, Peru'],
  ['MDD', 'The Madre de Dios forest', 1, '', 'the Amazon lowlands', 'Amazon forest the Inca never truly conquered.'],
  // Collasuyu, the south-east
  ['CNS', 'Canas and Canchis', 1, 'Raqchi', 'southern Cusco region'],
  ['LUP', 'Lupaca', 1, 'Chucuito', 'the west shore of Lake Titicaca'],
  ['QLL', 'Colla', 1, 'Hatuncolla', 'the north shore of Lake Titicaca'],
  ['TWK', 'Tiwanaku', 1, 'Tiwanaku', 'the south shore of Lake Titicaca, Bolivia'],
  ['PCJ', 'Pacajes', 2, '', 'the altiplano, round La Paz', 'Aymara lands on the high plateau south of Lake Titicaca.'],
  ['CHR', 'Charcas', 1, '', 'Chuquisaca, Bolivia', 'A southern province, rich later from Potosí\'s silver.'],
  ['CCB', 'Cochabamba', 1, 'Incallajta', 'Cochabamba, Bolivia'],
  ['LPZ', 'Chuquiago', 1, '', 'La Paz valley, Bolivia', 'A gold-bearing valley, later the site of La Paz.'],
  ['PRC', 'Porco', 1, 'Porco', 'the silver mines, Potosí'],
  ['CHC', 'Chichas', 1, '', 'Tupiza, Bolivia', 'A southern highland province on the road to Tucumán.'],
  ['ATC', 'Atacama', 1, 'San Pedro', 'the Atacama, Chile'],
  ['DGT', 'Diaguita', 1, '', 'Copiapó and Coquimbo, Chile', 'Desert valleys of northern Chile.'],
  ['TCM', 'Tucumán', 1, '', 'north-western Argentina', 'The empire\'s south-eastern frontier.'],
  ['CLE', 'Chile', 1, '', 'central Chile, to the Maule', 'The empire\'s southern limit at the Maule river, where the Mapuche held the Inca back.'],
  // Cuntisuyu, the south-west
  ['CND', 'Condesuyos', 1, '', 'Arequipa highlands, Peru', 'Highlands of Cuntisuyu, the south-western quarter of the empire.'],
  ['ARQ', 'Arequipa', 1, '', 'Arequipa, Peru', 'Valleys below the volcano Misti.'],
  ['CLC', 'Colcha', 1, '', 'the Colca valley, Peru', 'A deep canyon lined with terraces.'],
  ['ARC', 'Arica and Tarapacá', 2, '', 'the far south coast', 'Desert valleys and guano islands on the far south coast.'],
  ['AYM', 'Aymaraes', 2, '', 'Apurímac, Peru', 'Highland valleys of Apurímac.'],
];

export const borders = pairs(`
  CUZ-SVL CUZ-ABN CUZ-PCT CUZ-CNS CUZ-AYM CUZ-VLB SVL-VLB SVL-PCT ABN-ADH ABN-AYM ABN-VLB ADH-VLC ADH-AYM VLC-JAU VLC-NZC
  VLC-AYM JAU-TRM JAU-PCM JAU-CNH TRM-PUM PUM-HNU PUM-PCM HNU-CNC HNU-HYL CNC-HYL CNC-CJM HYL-CHM HYL-PCM CJM-CHP CJM-CHM
  CJM-LMB CJM-PYT CHM-LMB LMB-PYT LMB-TMB PYT-TMB PYT-TMP TMB-PNA TMB-TMP PNA-TMP PNA-QIT TMP-CRA CRA-PRH PRH-QIT QIT-CRN
  CRN-PAS PCM-CNH CNH-NZC NZC-AYM NZC-CND CHP-HNU
  VLB-MDD PCT-MDD
  CNS-QLL CNS-CLC CNS-CND QLL-LUP QLL-MDD LUP-TWK LUP-ARC LUP-CLC TWK-PCJ PCJ-LPZ PCJ-CHR PCJ-ARC LPZ-CCB CCB-CHR CHR-PRC
  PRC-CHC CHC-TCM CHC-ATC ATC-ARC ATC-DGT DGT-CLE DGT-TCM TCM-CLE
  CND-AYM CND-CLC CND-ARQ ARQ-CLC ARQ-ARC CLC-LUP
`);

export const links = [
  ['$QNN', 'The Qhapaq Ñan (highland road)', 2, ['QIT', 'TMP', 'CJM', 'HNU', 'PUM', 'JAU', 'VLC', 'CUZ', 'QLL', 'PCJ', 'CHR', 'TCM']],
  ['$CST', 'The coast road', 2, ['TMB', 'LMB', 'CHM', 'PCM', 'CNH', 'NZC', 'ARQ', 'ARC', 'ATC', 'DGT', 'CLE']],
  ['$TTC', 'Lake Titicaca', 1, ['QLL', 'LUP', 'TWK', 'PCJ']],
  ['$PAC', 'The Pacific balsa route', 2, ['PNA', 'TMB', 'CHM', 'PCM', 'CNH']],
];
