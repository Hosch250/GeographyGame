// Egypt of the Pharaohs (1250 BC) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// A starting deck under Africa; it gives the visas for Thebes, Memphis and the Nile journey.
// Egypt under Ramesses II: the 22 nomes of Upper Egypt, numbered from Elephantine downstream, and the 20 of Lower
// Egypt, numbered from Memphis, with Nubia (Wawat and Kush), the western oases, the deserts and the Canaanite
// provinces. Nome lists are New Kingdom and later; the Delta nomes' borders are uncertain and approximate here. The
// Nile is split into stretches so that it doesn't join every nome at once.
// Codes: U01–U22 are the Upper Egyptian nomes, L01–L20 the Lower Egyptian ones.
import { pairs } from './empirelib.mjs';

export const meta = { className: 'EgyptOfThePharaohsDeck', title: 'Egypt of the Pharaohs', year: -1250, tileSet: 'EgyptOfThePharaohs', summary: 'mean + 1 SD of reshuffles before a win is 1.4 (mean 0.79), 0 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 8 of 61 tiles have 2 copies' };

export const provinces = [
  // Upper Egypt, south to north
  ['U01', 'Ta-Seti, the Land of the Bow', 1, 'Elephantine', 'Aswan'],
  ['U02', 'Throne of Horus', 1, 'Edfu', 'Edfu'],
  ['U03', 'The Shrine', 1, 'Nekhen', 'Esna and el-Kab'],
  ['U04', 'Waset, the Sceptre', 1, 'Thebes', 'Luxor'],
  ['U05', 'The Two Falcons', 1, 'Coptos', 'Qift'],
  ['U06', 'The Crocodile', 1, 'Dendera', 'Dendera'],
  ['U07', 'The Sistrum', 1, 'Hu', 'Hu, near Nag Hammadi'],
  ['U08', 'The Great Land', 1, 'Thinis and Abydos', 'Sohag and Abydos'],
  ['U09', 'Min', 1, 'Akhmim', 'Akhmim'],
  ['U10', 'The Cobra', 1, 'Tjebu', 'Qaw el-Kebir'],
  ['U11', 'The Set Animal', 1, 'Shashotep', 'Shutb'],
  ['U12', 'The Viper Mountain', 1, 'Per-Nemty', 'Deir el-Gabrawi'],
  ['U13', 'Upper Sycamore', 1, 'Asyut', 'Asyut'],
  ['U14', 'Lower Sycamore', 1, 'Cusae', 'el-Qusiya and Meir'],
  ['U15', 'The Hare', 1, 'Hermopolis', 'el-Ashmunein and Amarna'],
  ['U16', 'The Oryx', 1, 'Hebenu', 'Beni Hasan and Minya'],
  ['U17', 'The Jackal', 1, 'Hardai', 'el-Qeis'],
  ['U18', 'Nemty', 1, 'Hut-nesut', 'el-Hiba'],
  ['U19', 'The Two Sceptres', 1, 'Per-Medjed', 'el-Bahnasa'],
  ['U20', 'Upper Oleander', 1, 'Herakleopolis', 'Ihnasya'],
  ['U21', 'Lower Oleander', 1, 'Meidum', 'Meidum and Beni Suef'],
  ['U22', 'The Knife', 1, 'Tepihu', 'Atfih'],
  // Lower Egypt, from Memphis
  ['L01', 'The White Walls', 1, 'Memphis', 'Mit Rahina and Saqqara'],
  ['L02', 'The Foreleg', 1, 'Letopolis', 'Ausim'],
  ['L03', 'The West', 1, 'Hermopolis Parva', 'Damanhur'],
  ['L04', 'Southern Shield', 1, 'Ka-heseb', 'Tanta area'],
  ['L05', 'Northern Shield', 1, 'Sais', 'Sa el-Hagar'],
  ['L06', 'The Mountain Bull', 1, 'Xois', 'Sakha'],
  ['L07', 'West Harpoon', 1, 'Metelis', 'Fuwa and Rosetta'],
  ['L08', 'East Harpoon', 1, 'Tjeku', 'Wadi Tumilat'],
  ['L09', 'Andjety', 2, 'Busiris', 'Abusir Bana'],
  ['L10', 'The Black Bull', 2, 'Athribis', 'Benha'],
  ['L11', 'The Heseb Bull', 1, 'Taremu', 'Tell el-Muqdam'],
  ['L12', 'The Calf and Cow', 1, 'Sebennytos', 'Samannud'],
  ['L13', 'The Prospering Sceptre', 1, 'Heliopolis', 'Cairo'],
  ['L14', 'The Foremost of the East', 1, 'Tjaru', 'Tell Hebua, near Qantara'],
  ['L15', 'The Ibis', 1, 'Ba\'h', 'Tell el-Baqliya'],
  ['L16', 'The Fish', 2, 'Mendes', 'Tell el-Rub\'a'],
  ['L17', 'Behdet', 1, 'Sma-Behdet', 'Tell el-Balamun'],
  ['L18', 'Prince of the South', 1, 'Bubastis', 'Zagazig'],
  ['L19', 'Prince of the North', 1, 'Pi-Ramesses', 'Qantir, Ramesses II\'s capital'],
  ['L20', 'Sopdu', 1, 'Per-Sopdu', 'Saft el-Hinna'],
  // Beyond the valley
  ['FAY', 'The Faiyum', 1, 'Shedet', 'the Faiyum'],
  ['WAW', 'Wawat', 1, 'Aniba', 'Lower Nubia, flooded by Lake Nasser'],
  ['KSH', 'Kush', 1, 'Napata', 'Upper Nubia, northern Sudan'],
  ['KHA', 'The Southern Oasis', 1, 'Kharga', 'Kharga Oasis'],
  ['DKH', 'Dakhla Oasis', 1, '', 'Dakhla Oasis', 'An oasis in the Western Desert, ruled from the Nile since the Old Kingdom.'],
  ['FRF', 'Farafra Oasis', 1, '', 'Farafra Oasis', 'The smallest of the Western Desert oases.'],
  ['BAH', 'The Northern Oasis', 1, '', 'Bahariya Oasis', 'An oasis known for its wine.'],
  ['EDS', 'The Eastern Desert', 2, '', 'the Red Sea Hills and the gold mines', 'Desert hills with gold mines worked for the pharaohs.'],
  ['SIN', 'Sinai', 1, 'Serabit el-Khadim', 'the Sinai turquoise mines'],
  ['THN', 'Tjehenu', 1, '', 'the Libyan coast west of the Delta', 'Libyan peoples on the western border; Ramesses II built forts along the coast against them.'],
  ['KNN', 'Canaan', 1, 'Gaza', 'Israel and Palestine'],
  ['UPE', 'Upe', 1, 'Kumidi', 'southern Lebanon and around Damascus'],
  ['AMR', 'Amurru', 1, '', 'northern Lebanon and western Syria', 'A kingdom on the Levant coast that went over to Egypt before Kadesh. The Hittites took it back, and the treaty of 1259 BC left it theirs.'],
];

export const borders = pairs(`
  U01-U02 U02-U03 U03-U04 U04-U05 U05-U06 U06-U07 U07-U08 U08-U09 U09-U10 U10-U11 U11-U12 U12-U13 U13-U14 U14-U15 U15-U16
  U16-U17 U17-U18 U18-U19 U19-U20 U20-U21 U21-U22 U22-L01 U20-FAY U21-FAY
  L01-L02 L01-L13 L02-L03 L02-L04 L02-L10 L03-L04 L03-L05 L03-L07 L03-THN L04-L05 L04-L10 L05-L06 L05-L07 L06-L07 L06-L12
  L06-L09 L09-L10 L09-L11 L09-L12 L10-L13 L10-L11 L11-L18 L11-L16 L13-L18 L13-L08 L18-L20 L18-L19 L20-L08 L08-L14 L14-L19
  L19-L16 L16-L17 L16-L15 L15-L12 L15-L17 L12-L16 L11-L19 L04-L09
  U01-WAW WAW-KSH U04-KHA U08-KHA KHA-DKH DKH-FRF FRF-BAH BAH-U19 BAH-THN U05-EDS U02-EDS EDS-WAW L14-SIN SIN-EDS SIN-KNN
  KNN-UPE UPE-AMR KNN-AMR
`);

export const links = [
  ['$NUP', 'The Nile in Upper Egypt', 2, ['WAW', 'U01', 'U02', 'U03', 'U04', 'U05', 'U06', 'U07', 'U08']],
  ['$NMD', 'The Nile in Middle Egypt', 2, ['U08', 'U10', 'U13', 'U15', 'U17', 'U19', 'U20', 'U22', 'L01']],
  ['$DLT', 'The Delta branches', 2, ['L01', 'L13', 'L10', 'L05', 'L09', 'L12', 'L16', 'L19']],
  ['$MED', 'Mediterranean Sea', 2, ['L07', 'L06', 'L17', 'L15', 'L14', 'KNN', 'AMR', 'THN']],
  ['$WHR', 'The Ways of Horus', 1, ['L14', 'SIN', 'KNN']],
  ['$RED', 'Red Sea', 1, ['EDS', 'SIN', 'WAW']],
];
