// Japan's old provinces (1600) empire deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// A starting deck under Asia; it gives the visas for Nara, Heian-kyō, Edo, the Narrow Road and the Tōkaidō.
// The 68 provinces (kuni) of the Gokishichidō, whose borders held from the 8th century to 1868, the year of
// Sekigahara. Played like a continent, with the three seas and the Tōkaidō and Nakasendō highways as links.
// Write the C# with: node export-cs.mjs japan1600
export const meta = { className: 'JapansOldProvincesDeck', title: 'Japan\'s old provinces', year: 1600, tileSet: 'JapansOldProvinces' };

// [code, name, copies, capital or seat, today]
export const provinces = [
  // the Kinai, the five home provinces
  ['YMS', 'Yamashiro', 1, 'Kyoto', 'southern Kyoto prefecture'],
  ['YMT', 'Yamato', 1, 'Nara', 'Nara prefecture'],
  ['KWC', 'Kawachi', 1, '', 'eastern Osaka prefecture'],
  ['IZM', 'Izumi', 1, 'Sakai', 'south-western Osaka prefecture'],
  ['STU', 'Settsu', 1, 'Osaka', 'northern Osaka and south-eastern Hyōgo'],
  // Tōkaidō
  ['IGA', 'Iga', 1, '', 'western Mie prefecture'],
  ['ISE', 'Ise', 1, 'Tsu', 'most of Mie prefecture'],
  ['SHM', 'Shima', 1, 'Toba', 'the Shima peninsula, Mie'],
  ['OWR', 'Owari', 1, 'Kiyosu', 'western Aichi prefecture'],
  ['MKW', 'Mikawa', 1, 'Okazaki', 'eastern Aichi prefecture'],
  ['TTM', 'Tōtōmi', 1, 'Hamamatsu', 'western Shizuoka prefecture'],
  ['SRG', 'Suruga', 1, 'Sunpu', 'central Shizuoka prefecture'],
  ['IZU', 'Izu', 1, '', 'the Izu peninsula, Shizuoka'],
  ['KAI', 'Kai', 1, 'Kōfu', 'Yamanashi prefecture'],
  ['SGM', 'Sagami', 1, 'Odawara', 'most of Kanagawa prefecture'],
  ['MSS', 'Musashi', 1, 'Edo', 'Tokyo, Saitama and eastern Kanagawa'],
  ['AWB', 'Awa (Bōsō)', 1, '', 'southern Chiba prefecture'],
  ['KZS', 'Kazusa', 1, '', 'central Chiba prefecture'],
  ['SMS', 'Shimōsa', 1, '', 'northern Chiba and south-western Ibaraki'],
  ['HTC', 'Hitachi', 1, 'Mito', 'most of Ibaraki prefecture'],
  // Tōsandō
  ['OMI', 'Ōmi', 1, 'Ōtsu', 'Shiga prefecture'],
  ['MNO', 'Mino', 1, 'Gifu', 'southern Gifu prefecture'],
  ['HDA', 'Hida', 1, 'Takayama', 'northern Gifu prefecture'],
  ['SNN', 'Shinano', 1, 'Matsumoto', 'Nagano prefecture'],
  ['KZK', 'Kōzuke', 1, '', 'Gunma prefecture'],
  ['SMT', 'Shimotsuke', 1, 'Utsunomiya', 'Tochigi prefecture'],
  ['MTU', 'Mutsu', 1, '', 'Fukushima, Miyagi, Iwate and Aomori'],
  ['DEW', 'Dewa', 1, '', 'Yamagata and Akita prefectures'],
  // Hokurikudō
  ['WKS', 'Wakasa', 1, 'Obama', 'south-western Fukui prefecture'],
  ['ECZ', 'Echizen', 1, 'Kitanoshō', 'most of Fukui prefecture'],
  ['KGA', 'Kaga', 1, 'Kanazawa', 'southern Ishikawa prefecture'],
  ['NOT', 'Noto', 1, '', 'the Noto peninsula, Ishikawa'],
  ['ETC', 'Etchū', 1, 'Toyama', 'Toyama prefecture'],
  ['ECG', 'Echigo', 1, 'Kasugayama', 'Niigata prefecture'],
  ['SAD', 'Sado', 1, '', 'Sado Island, Niigata'],
  // San'indō
  ['TNB', 'Tanba', 1, 'Kameyama', 'central Kyoto and eastern Hyōgo'],
  ['TNG', 'Tango', 1, '', 'northern Kyoto prefecture'],
  ['TJM', 'Tajima', 1, 'Izushi', 'northern Hyōgo prefecture'],
  ['INB', 'Inaba', 1, 'Tottori', 'eastern Tottori prefecture'],
  ['HOK', 'Hōki', 1, 'Yonago', 'western Tottori prefecture'],
  ['IZO', 'Izumo', 1, 'Matsue', 'eastern Shimane prefecture'],
  ['IWM', 'Iwami', 1, '', 'western Shimane prefecture'],
  ['OKI', 'Oki', 1, '', 'the Oki Islands, Shimane'],
  // San'yōdō
  ['HRM', 'Harima', 1, 'Himeji', 'south-western Hyōgo prefecture'],
  ['MMS', 'Mimasaka', 1, 'Tsuyama', 'northern Okayama prefecture'],
  ['BZN', 'Bizen', 1, 'Okayama', 'south-eastern Okayama prefecture'],
  ['BTC', 'Bitchū', 1, '', 'western Okayama prefecture'],
  ['BNG', 'Bingo', 1, '', 'eastern Hiroshima prefecture'],
  ['AKI', 'Aki', 1, 'Hiroshima', 'western Hiroshima prefecture'],
  ['SUO', 'Suō', 1, 'Yamaguchi', 'eastern Yamaguchi prefecture'],
  ['NGT', 'Nagato', 1, 'Hagi', 'western Yamaguchi prefecture'],
  // Nankaidō
  ['KII', 'Kii', 1, 'Wakayama', 'Wakayama and southern Mie'],
  ['AWJ', 'Awaji', 1, '', 'Awaji Island, Hyōgo'],
  ['AWS', 'Awa (Shikoku)', 1, 'Tokushima', 'Tokushima prefecture'],
  ['SNK', 'Sanuki', 1, 'Takamatsu', 'Kagawa prefecture'],
  ['IYO', 'Iyo', 1, 'Matsuyama', 'Ehime prefecture'],
  ['TSA', 'Tosa', 1, 'Kōchi', 'Kōchi prefecture'],
  // Saikaidō
  ['CKZ', 'Chikuzen', 1, 'Hakata', 'western Fukuoka prefecture'],
  ['CKG', 'Chikugo', 1, 'Kurume', 'southern Fukuoka prefecture'],
  ['BZE', 'Buzen', 1, 'Kokura', 'eastern Fukuoka and northern Ōita'],
  ['BGO', 'Bungo', 1, 'Funai', 'most of Ōita prefecture'],
  ['HZN', 'Hizen', 1, 'Saga', 'Saga and Nagasaki prefectures'],
  ['HGO', 'Higo', 1, 'Kumamoto', 'Kumamoto prefecture'],
  ['HYG', 'Hyūga', 1, '', 'Miyazaki prefecture'],
  ['OSM', 'Ōsumi', 1, '', 'eastern Kagoshima prefecture'],
  ['STM', 'Satsuma', 1, 'Kagoshima', 'western Kagoshima prefecture'],
  ['IKI', 'Iki', 1, '', 'Iki Island, Nagasaki'],
  ['TSU', 'Tsushima', 1, '', 'Tsushima, Nagasaki'],
];

// land borders, and short crossings: Kanmon, Akashi, Naruto, and the islands to the nearest shore
export const borders = `
  YMS-OMI YMS-TNB YMS-STU YMS-KWC YMS-YMT YMS-IGA YMT-KWC YMT-IGA YMT-ISE YMT-KII KWC-IZM KWC-STU KWC-KII IZM-STU IZM-KII
  STU-TNB STU-HRM IGA-ISE IGA-OMI ISE-KII ISE-SHM ISE-OMI ISE-MNO ISE-OWR OWR-MNO OWR-MKW MKW-MNO MKW-SNN MKW-TTM
  TTM-SNN TTM-SRG SRG-SNN SRG-KAI SRG-SGM SRG-IZU IZU-SGM KAI-SNN KAI-MSS KAI-SGM SGM-MSS MSS-KZK MSS-SMS MSS-SNN
  AWB-KZS KZS-SMS SMS-HTC SMS-SMT HTC-SMT HTC-MTU
  OMI-MNO OMI-ECZ OMI-WKS OMI-TNB MNO-SNN MNO-HDA MNO-ECZ HDA-SNN HDA-ETC HDA-KGA HDA-ECZ SNN-KZK SNN-ECG SNN-ETC
  KZK-SMT KZK-MTU KZK-ECG SMT-MTU MTU-ECG MTU-DEW DEW-ECG
  WKS-ECZ WKS-TNB WKS-TNG ECZ-KGA KGA-ETC KGA-NOT NOT-ETC ETC-ECG
  TNB-TNG TNB-TJM TNB-HRM TNG-TJM TJM-HRM TJM-INB INB-HRM INB-MMS INB-HOK HOK-MMS HOK-BTC HOK-BNG HOK-IZO IZO-BNG IZO-IWM
  IWM-BNG IWM-AKI IWM-SUO IWM-NGT HRM-MMS HRM-BZN MMS-BTC MMS-BZN BZN-BTC BTC-BNG BNG-AKI AKI-SUO SUO-NGT
  AWS-SNK AWS-IYO AWS-TSA SNK-IYO IYO-TSA
  CKZ-BZE CKZ-BGO CKZ-CKG CKZ-HZN CKG-BGO CKG-HGO CKG-HZN BZE-BGO BGO-HGO BGO-HYG HGO-HYG HGO-OSM HGO-STM HYG-OSM OSM-STM
  NGT-BZE AWJ-HRM AWJ-AWS SAD-ECG OKI-IZO IKI-CKZ IKI-TSU
`.trim().split(/\s+/).map((s) => s.split('-'));

// [code, name, copies, provinces on it]
export const links = [
  ['$SET', 'The Inland Sea', 1, ['STU', 'IZM', 'HRM', 'BZN', 'BTC', 'BNG', 'AKI', 'SUO', 'NGT', 'AWJ', 'AWS', 'SNK', 'IYO', 'BZE', 'BGO']],
  ['$JPS', 'The Sea of Japan', 1, ['WKS', 'ECZ', 'KGA', 'NOT', 'ETC', 'ECG', 'SAD', 'DEW', 'TNG', 'TJM', 'INB', 'HOK', 'IZO', 'IWM', 'OKI', 'NGT', 'CKZ', 'HZN', 'IKI', 'TSU']],
  ['$PAC', 'The Pacific coast', 1, ['KII', 'ISE', 'SHM', 'OWR', 'MKW', 'TTM', 'SRG', 'IZU', 'SGM', 'MSS', 'AWB', 'KZS', 'SMS', 'HTC', 'MTU', 'AWS', 'TSA', 'HYG', 'OSM', 'STM']],
  ['$TKD', 'The Tōkaidō', 1, ['YMS', 'OMI', 'ISE', 'OWR', 'MKW', 'TTM', 'SRG', 'SGM', 'MSS']],
  ['$NKS', 'The Nakasendō', 1, ['YMS', 'OMI', 'MNO', 'SNN', 'KZK', 'MSS']],
];
