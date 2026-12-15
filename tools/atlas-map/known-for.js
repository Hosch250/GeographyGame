// What each place is best known for, shown by the atlas's "Known for" fill. Hand-kept: edit freely.
//
//   CODE: [kind, item],   kind is music, food, sport or tradition
//
// Drafted from Wikidata (items whose country of origin is the place, ranked by how many Wikipedia languages cover them),
// then reviewed. The comment on each row says where it came from:
//   ok      the Wikidata pick, kept
//   fixed   replaced by hand; "was" is the Wikidata pick
//   check   kept, but weak or shared: worth a look
//   none    Wikidata has nothing; null until someone fills it
// "alt" lists the next picks by kind with their language counts.
// An item can belong to several places: it says "associated with", never "invented in".

const KNOWN_FOR = {

  // ---------- Africa ----------
  DZA: ["music", "Raï"], // Algeria · ok (38)
  //   alt music: raï 38, Ahellil 10, Algerian chaabi 10 | food: Baghrir 23, kisra 17, Chakhchoukha 15
  AGO: ["music", "Kizomba"], // Angola · ok (29)
  //   alt music: kizomba 29, kuduro 18, semba 11 | food: chicken moambe 13, Kissuto rombo 3, Cabrito (Goat Meat Stew) 0
  BEN: ["food", "Eba"], // Benin · check: Eba is mostly Nigerian (16)
  //   alt music: agbadza 11, Ewe music 2, zinli 2 | food: Eba 16, banku 16, Amiwô 8
  BWA: ["food", "Seswaa"], // Botswana · ok (14)
  //   alt music: Tswana music 2 | food: seswaa 14, bogobe jwa lerotse 8, dikgobe 5
  BFA: ["food", "Akassa"], // Burkina Faso · check: barely known on Wikipedia (3)
  //   alt music: rock mossi 1, takborsé 0 | food: akassa 3, Gonré 1, Babenda 1
  BDI: ["music", "Royal drummers (Karyenda)"], // Burundi · fixed, was Boko Boko Harees (food, 0); UNESCO intangible heritage
  //   alt food: Boko Boko Harees 0
  CPV: ["music", "Morna"], // Cabo Verde · ok (29)
  //   alt music: morna 29, coladeira 9, batuque 9 | food: Cachupa 23
  CMR: ["food", "Ndolé"], // Cameroon · ok (15)
  //   alt music: makossa 13, bikutsi 12, bend-skin 4 | food: Ndolé 15, achu 11, Chikwangue 10
  CAF: ["food", "Maboké"], // Central African Republic · check: barely known (5)
  //   alt food: Maboké 5
  TCD: ["food", "Kisra"], // Chad · check: shared with Sudan (17)
  //   alt food: kisra 17, Esh 2, La bouillie 1
  COM: null, // Comoros · none
  COG: ["music", "Soukous"], // Congo · ok (21)
  //   alt music: soukous 21, Congolese rumba 14 | food: chicken moambe 13 | sport: Nzango 3
  CIV: ["food", "Kedjenou"], // Côte d'Ivoire · ok (14)
  //   alt music: zouglou 6, logobi 3, Ivorian hip hop 2 | food: Kedjenou 14, Ablo 4, Foutou banane 3
  DJI: ["music", "Balwo"], // Djibouti · check: barely known (7)
  //   alt music: balwo 7
  COD: ["music", "Soukous"], // DR Congo · ok (21)
  //   alt music: soukous 21, Congolese rumba 14, mutuashi 1 | food: chicken moambe 13, Babute 8, Mashanza 1 | sport: Nzango 3
  EGY: ["food", "Koshari"], // Egypt · fixed, was Jalebi (food, 63)
  //   alt music: mahraganat 7, taqtuqa 3 | food: Jalebi 63, shakshuka 53, kofta 48
  GNQ: null, // Equatorial Guinea · none
  ERI: ["food", "Kitfo"], // Eritrea · ok (19)
  //   alt music: guayla 0 | food: Kitfo 19, shiro 15, Gored gored 15
  SWZ: ["tradition", "Umhlanga (Reed Dance)"], // Eswatini · fixed
  ETH: ["food", "Injera"], // Ethiopia · ok (51)
  //   alt music: Ethio-jazz 6, Bolel 2 | food: injera 51, Wat (food) 22, Kitfo 19 | sport: Donga 3
  GAB: ["music", "Ntcham"], // Gabon · check: barely known (1)
  //   alt music: Ntcham 1
  GMB: ["music", "Mbalax"], // Gambia · ok (21)
  //   alt music: mbalax 21, Gambian hip hop 2 | food: domoda 7
  GHA: ["food", "Fufu"], // Ghana · ok (50)
  //   alt music: highlife 25, apala 9, Kpanlogo 9 | food: fufu 50, jollof rice 36, banku 16 | sport: Chaskele 4
  GIN: ["music", "Kuku"], // Guinea · check: barely known (1)
  //   alt music: Kuku 1 | food: kabissé 0, Louhouré noun coco 0, yaihai cake 0
  GNB: ["music", "Gumbé"], // Guinea-Bissau · check: barely known (6)
  //   alt music: gumbé 6
  KEN: ["food", "Ugali"], // Kenya · ok (35)
  //   alt music: taarab 16, benga music 6, Kenyan hip hop 2 | food: ugali 35, kisra 17, Nyama choma 10
  LSO: ["music", "Famo"], // Lesotho · check: barely known (4)
  //   alt music: famo 4
  LBR: ["music", "Palm-wine music"], // Liberia · check: barely known (9)
  //   alt music: palm-wine music 9 | food: Plasas 0
  LBY: ["food", "Bazeen"], // Libya · ok (15)
  //   alt music: alriyfy music 1, Libyan mawwal 1, Tubilah Walidia 1 | food: bazeen 15, Usban 14, Taguella 11
  MDG: ["food", "Romazava"], // Madagascar · ok (11)
  //   alt music: Hiragasy 10, tsapiky 3, Bahoejy 2 | food: Romazava 11, Koba 11, Mofo gasy 6 | sport: savika 4
  MWI: ["food", "Nsima"], // Malawi · fixed, was Kunga cake (food, 7)
  //   alt food: Kunga cake 7
  MLI: ["food", "Taguella"], // Mali · ok (11)
  //   alt music: zikiri 0 | food: Taguella 11, maafe 9, Ngome 2
  MRT: ["music", "Nasheed"], // Mauritania · check: nasheed is Islamic song, not Mauritanian (32)
  //   alt music: nasheed 32
  MUS: ["music", "Sega"], // Mauritius · ok (18)
  //   alt music: sega 18, seggae 8, sega tambour of Rodrigues Island 7 | food: rougail 4, Bol renversé 2, Vindaye 2
  MAR: ["food", "Tajine"], // Morocco · ok (49)
  //   alt music: Gnawa music 17, Ahidus 13, reggada 10 | food: tajine 49, Harira 41, snail as food 33 | sport: reggada 10
  MOZ: ["music", "Chopi timbila"], // Mozambique · check: an instrument and its music (9)
  //   alt music: chopi timbila 9, Pandza 0 | food: matapa 9, Kunga cake 7, peri peri chicken 6
  NAM: null, // Namibia · none
  NER: ["food", "Kilishi"], // Niger · ok (14)
  //   alt music: Nigerien hip hop 3, Zaley 3 | food: kilishi 14, dambu 11
  NGA: ["food", "Jollof rice"], // Nigeria · ok (36)
  //   alt music: apala 9, Sakara music 6, Igbo music 5 | food: jollof rice 36, moin moin 18, palm nut soup 16 | sport: Dambe 9, loofball 2, Gidigbo 0
  RWA: ["music", "Ikinimba"], // Rwanda · check: barely known (3)
  //   alt music: Ikinimba 3
  STP: null, // São Tomé and Príncipe · none
  SEN: ["food", "Thieboudienne"], // Senegal · fixed, was jollof rice (food, 36); jollof rice is shared with Nigeria and Ghana
  //   alt music: mbalax 21, Senegalese hip hop 3, Marimbalax 1 | food: jollof rice 36, Thieboudienne 32, Yassa (edziban) 22
  SYC: ["music", "Montea"], // Seychelles · ok (17)
  //   alt music: montea 17 | food: saffron rice 10, Shark chutney 8, Ladob 5
  SLE: ["music", "Palm-wine music"], // Sierra Leone · check: barely known (9)
  //   alt music: palm-wine music 9, gumbé 6 | food: frejon 9, Plasas 0
  SOM: ["food", "Lahoh"], // Somalia · ok (29)
  //   alt music: balwo 7, fanka 1 | food: Lahoh 29, maraq 7, Sabaayad 7
  ZAF: ["food", "Braai"], // South Africa · fixed, was psychedelic trance (music, 35); or amapiano (music)
  //   alt music: psychedelic trance 35, kwaito 20, Amapiano 18 | food: bobotie 29, bunny chow 24, chakalaka 23 | sport: Super Rugby 31, Nguni stick fighting 5
  SSD: ["food", "Kisra"], // South Sudan · ok (17)
  //   alt food: kisra 17
  SDN: ["food", "Kisra"], // Sudan · fixed, was Jalebi (food, 63)
  //   alt food: Jalebi 63, kisra 17, Umm Rgaigah 1 | sport: Nuba fighting 9
  TZA: ["food", "Mandazi"], // Tanzania · ok (20)
  //   alt music: taarab 16, bongo flava 12, muziki wa dansi 5 | food: Mandazi 20, Nyama choma 10, Kunga cake 7
  TGO: ["food", "Eba"], // Togo · check: Eba is mostly Nigerian (16)
  //   alt music: Togolese hip hop 2, Ewe music 2, Were music 1 | food: Eba 16, banku 16, Asaro 5
  TUN: ["food", "Mechouia salad"], // Tunisia · ok (20)
  //   alt music: music of Tunisia 9, Stambeli 5, Tunisian underground music 3 | food: Mechouia salad 20, Lablabi 18, Fricasse 16
  UGA: ["food", "Matoke"], // Uganda · fixed, was kisra (food, 17)
  //   alt music: Bigwala 6, Kadodi 3, Kadongo kamu 2 | food: kisra 17, Matoke 15, Nyama choma 10
  ESH: null, // Western Sahara · none
  ZMB: ["music", "Zamrock"], // Zambia · ok (11)
  //   alt music: Zamrock 11 | food: Ifisashi 4
  ZWE: ["music", "Chimurenga music"], // Zimbabwe · check: barely known (8)
  //   alt music: chimurenga music 8, Zimdancehall 4, Zimbabwean jazz 3 | food: Muboora 1, umxhanxa 0

  // ---------- Asia ----------
  AFG: ["food", "Kabuli pulaw"], // Afghanistan · ok (28)
  //   alt music: Afghan hip hop 2, Klasik 1 | food: Kabuli pulaw 28, Aush 25, tandyr nan 24
  ARM: ["food", "Lavash"], // Armenia · ok (62)
  //   alt music: rabiz 9, Armenian folk music 7, Armenian jazz 6 | food: lavash 62, shish kebab 30, Aush 25
  AZE: ["food", "Dolma"], // Azerbaijan · check: dolma is claimed across the region (59)
  //   alt music: mugham 35, Ashiqs of Azerbaijan 22, Azerbaijani jazz 10 | food: dolma 59, piti 26, Aush 25 | sport: Pehlevanliq culture: traditional zorkhana games, sports and wrestling 0
  BHR: ["music", "Fijiri"], // Bahrain · check: barely known (8)
  //   alt music: fijiri 8 | sport: CBB Medal - Hamad (Grand Prix 10th Anniversary) 0
  BGD: ["food", "Sandesh"], // Bangladesh · ok (15)
  //   alt music: Bhatiali 4, Sari gan 2, Bangladeshi hip hop 2 | food: sandesh 15, Pithali 14, Soft Khichuri 9 | sport: Lathi khela 8, Boli Khela 8, Mokkar Boli Khela 3
  BTN: ["food", "Ema datshi"], // Bhutan · ok (20)
  //   alt food: Ema datshi 20, kewa datshi 3
  BRN: ["food", "Ambuyat"], // Brunei · ok (19)
  //   alt music: Malay music 6, Malay orchestra 2 | food: ambuyat 19, Cucur cake 12, clorot 10
  KHM: ["food", "Prahok"], // Cambodia · ok (15)
  //   alt music: pinpeat 6, Chamrieng Samai 3, rom kbach 2 | food: prahok 15, fish amok 11, kuy teav 10 | sport: Khmer traditional wrestling 4, Tugging rituals and games 2
  CHN: ["sport", "Kung fu"], // China · fixed, was ramen (food, 81); or Peking duck
  //   alt music: Peking opera 58, kunqu 38, cantopop 26 | food: ramen 81, Peking duck 55, mooncake 51 | sport: xiangqi 63, wushu 59, Sanda 33
  GEO: ["food", "Khachapuri"], // Georgia · ok (54)
  //   alt music: Georgian polyphonic singing 0 | food: khachapuri 54, Churchkhela 41, kharcho 31 | sport: Samorine 1, Chidaoba 1
  IND: ["tradition", "Yoga"], // India · fixed, was yoga (sport, 159); Wikidata files yoga as a sport
  //   alt music: mantra 95, qawwali 43, psychedelic trance 35 | food: curry 85, chapati 63, lassi 58 | sport: yoga 159, chaturanga 54, seven stones 15
  IDN: ["music", "Gamelan"], // Indonesia · ok (61)
  //   alt music: gamelan 61, nasheed 32, dangdut 27 | food: Tempeh 52, nasi goreng 49, rendang 43 | sport: Baris 10, Pacu Jalur 7, pacoa jara 2
  IRN: ["sport", "Polo"], // Iran · fixed, was mantra (music, 95)
  //   alt music: mantra 95, folk metal 51, music of Iran 18 | food: pilaf 93, ayran 66, rock candy 41 | sport: Pahlevani wrestling 8, Court piece 6, Royaha Karting Championship 0
  IRQ: ["food", "Kibbeh"], // Iraq · ok (46)
  //   alt music: Iraqi maqam 9, Iraqi hip hop 1 | food: kibbeh 46, khash 32, lokma 29
  ISR: ["sport", "Krav Maga"], // Israel · ok (68)
  //   alt music: folk metal 51, psychedelic trance 35, Mizrahi music 18 | food: malawach 16, Bamba 15, Israeli salad 10 | sport: Krav Maga 68, Matkot 13, TAKI 3
  JPN: ["sport", "Judo"], // Japan · ok (151)
  //   alt music: noh 71, J-pop 69, ambient music 54 | food: sushi 133, sashimi 61, miso soup 55 | sport: judo 151, sumo 103, kickboxing 72
  JOR: ["food", "Mansaf"], // Jordan · ok (30)
  //   alt food: Mansaf 30, musakhan 26, galayet bandora 8
  KAZ: ["food", "Beshbarmak"], // Kazakhstan · fixed, was tandyr nan (food, 24)
  //   alt music: Kui 15, Q-pop 15, Kazakh pop 1 | food: tandyr nan 24, Kuyrdak 20, Dymdama 18 | sport: Kazakh wrestling 11, Kazakh Kuresi 0
  KWT: null, // Kuwait · none
  KGZ: ["sport", "Kok-boru"], // Kyrgyzstan · fixed, was tandyr nan (food, 24); UNESCO intangible heritage
  //   alt food: tandyr nan 24, Kuyrdak 20, Dymdama 18 | sport: Kok-borou 10
  LAO: ["food", "Larb"], // Laos · ok (27)
  //   alt music: mor lam 21, lam saravane 2, lam luang 1 | food: larb 27, koi 12, nam khao 9
  LBN: ["food", "Tabbouleh"], // Lebanon · ok (49)
  //   alt music: zajal 20, Lebanese hip hop 2 | food: Tabbouleh 49, kibbeh 46, manakish 27
  MYS: ["food", "Nasi lemak"], // Malaysia · fixed, was nasi goreng (food, 49)
  //   alt music: nasheed 32, dangdut 27, Dondang Sayang 13 | food: nasi goreng 49, Nasi lemak 40, ketupat 37 | sport: BoBoiBoy Galaxy Card 1
  MDV: ["food", "Maldive fish"], // Maldives · ok (10)
  //   alt food: Maldive fish 10, Garudiya 8, Mas riha 7
  MNG: ["music", "Morin khuur"], // Mongolia · check: an instrument; or Naadam (tradition) (35)
  //   alt music: morin khuur 35, Long song 16, Mongolian hip hop 3 | food: Buuz 24, Khuushuur 22, tsuivan 10 | sport: Mongolian wrestling 21, Horseback Archery 0
  MMR: ["sport", "Lethwei"], // Myanmar · ok (32)
  //   alt music: Burmese mono 0, Burmese stereo 0, nat thachin 0 | food: Mohinga 25, Nam ngiao 14, khauk swè thoke 8 | sport: Lethwei 32, Chinlone 18, sittuyin 17
  NPL: ["food", "Dal bhat"], // Nepal · ok (23)
  //   alt music: Deuda song 8, Sangini 6, Dapha music 5 | food: Dal bhat 23, Sel roti 18, Kinema 13 | sport: Yaniv 6, elephant football 3
  PRK: ["food", "Naengmyeon"], // North Korea · ok (37)
  //   alt music: DPRK-pop 4 | food: naengmyeon 37, kkakdugi 16, pyeonsu 8
  OMN: ["sport", "Camel racing"], // Oman · ok (31)
  //   alt sport: camel racing 31, yowlah 9
  PAK: ["food", "Lassi"], // Pakistan · check: lassi is Punjabi, shared with India (58)
  //   alt music: qawwali 43, Sufi rock 10, bandish 9 | food: lassi 58, gulab jamun 57, pakora 57 | sport: seven stones 15, 3-2-5 1
  PSE: ["food", "Musakhan"], // Palestine · ok (26)
  //   alt music: Palestinian hip-hop 4 | food: musakhan 26, makdous 19, sumaghiyyeh 14
  PHL: ["sport", "Arnis"], // Philippines · ok (35)
  //   alt music: Manila sound 5, Pinoy rock 5, Pinoy hip hop 2 | food: adobo 31, banana ketchup 28, Halo-halo 26 | sport: arnis 35, Modern Arnis 5, Dumog 4
  QAT: null, // Qatar · none
  RUS: ["food", "Olivier salad"], // Russia · ok (66)
  //   alt music: folk metal 51, Tuvan throat singing 26, hardbass 25 | food: Olivier salad 66, Beef Stroganoff 48, okroshka 45 | sport: Systema 23, Mas-wrestling 8, media football 8
  SAU: ["food", "Kabsa"], // Saudi Arabia · ok (42)
  //   alt music: samri 4, sheilat 1, Yamani palm music 1 | food: Kabsa 42, haneeth 6, gursan 3
  SGP: ["food", "Chilli crab"], // Singapore · ok (20)
  //   alt music: Malay music 6, rock kapak 3, Malay orchestra 2 | food: chilli crab 20, Kuih 16, Banmian 14
  KOR: ["music", "K-pop"], // South Korea · ok (97)
  //   alt music: K-pop 97, pansori 27, trot 23 | food: budae-jjigae 21, Shin Ramyun 18, Korean fried chicken 17 | sport: Taekkyeon 25, badugi 11, jokgu 5
  LKA: ["food", "Appam"], // Sri Lanka · check: shared with South India (43)
  //   alt music: Papare 2, Eelam Melody 0 | food: appam 43, Puttu 29, Kiribath 20
  SYR: ["food", "Muhammara"], // Syria · fixed, was Tabbouleh (food, 49)
  //   alt music: Qudud Halabiya 4 | food: Tabbouleh 49, kibbeh 46, lokma 29
  TWN: ["food", "Bubble tea"], // Taiwan · fixed, was mooncake (food, 51)
  //   alt music: Taiwanese opera 13, Hokkien pop 9, Beiguan 6 | food: mooncake 51, stinky tofu 26, pineapple cake 25
  TJK: ["food", "Qurutob"], // Tajikistan · fixed, was pilaf (food, 93)
  //   alt music: shashmaqam 26, falak 13 | food: pilaf 93, tandyr nan 24, Shakarap 8
  THA: ["sport", "Muay Thai"], // Thailand · ok (83)
  //   alt music: mor lam 21, Thai pop 7, luk krung 3 | food: pad thai 42, tom yum 42, tom kha kai 28 | sport: Muay Thai 83, elephant football 3
  TLS: null, // Timor-Leste · none
  TUR: ["food", "Döner kebab"], // Turkey · fixed, was ayran (food, 66)
  //   alt music: Anatolian rock 22, Sufi rock 10, Turkish folk music 8 | food: ayran 66, meze 46, sujuk 43 | sport: oil wrestling 38, Turkish archery 22, Matrak 7
  TKM: ["food", "Dograma"], // Turkmenistan · check: barely known (1)
  //   alt food: dograma 1 | sport: Turkmen Goresh 0
  ARE: ["food", "Dubai chocolate"], // United Arab Emirates · ok (38)
  //   alt food: Dubai chocolate 38 | sport: camel racing 31, yowlah 9, Medal - Mercedes Benz (Abu Dhabi Grand Prix 2017) 0
  UZB: ["food", "Pilaf"], // Uzbekistan · ok (93)
  //   alt music: shashmaqam 26, lazgi 9, katta ashula 6 | food: pilaf 93, tandyr nan 24, Ajapsandali 23
  VNM: ["food", "Pho"], // Vietnam · ok (59)
  //   alt music: Nhã Nhạc 20, Quan Họ 16, Ca trù singing 13 | food: pho 59, bánh xèo 24, Bun cha 20 | sport: Vovinam 22, Tugging rituals and games 2, Cắt Tê 1
  YEM: ["food", "Mutabak"], // Yemen · ok (24)
  //   alt music: sana'ani song 4, Hadhrami Music 3, Yemeni hip hop 2 | food: Mutabak 24, Saltah 18, malawach 16

  // ---------- Europe ----------
  ALB: ["music", "Albanian iso-polyphony"], // Albania · ok (22)
  //   alt music: Albanian iso-polyphony 22, tallava 9, Albanian hip hop 3 | food: Tavë Kosi 22, Ballokume 21, chickpea bread 6
  AND: ["food", "Trinxat"], // Andorra · ok (14)
  //   alt food: Trinxat 14
  AUT: ["food", "Sachertorte"], // Austria · ok (65)
  //   alt music: Austropop 10, hardstep 10, Guggenmusik 8 | food: Sachertorte 65, strudel 54, Wiener schnitzel 46 | sport: goalball 42, Viennese waltz 31, Préférence 3
  BLR: ["food", "Draniki"], // Belarus · fixed, was kissel (food, 36)
  //   alt music: koliadka 17, lazer 4 | food: kissel 36, paska 30, babka 26
  BEL: ["food", "Fries"], // Belgium · check: France claims fries too (102)
  //   alt music: Eurodance 47, electronic body music 33, hard trance 19 | food: fries 102, Sauerbraten 27, Waterzooi 27 | sport: Namur stilt jousting 15, Saboteur 9
  BIH: ["food", "Ćevapi"], // Bosnia and Herzegovina · fixed, was Bosnian pot (food, 19); also Serbia and Croatia
  //   alt music: Bosnian and Herzegovinian rock 2 | food: Bosnian pot 19, Tufahije 19, somun 4
  BGR: ["food", "Shopska salad"], // Bulgaria · ok (39)
  //   alt music: čalgija 4, Bulgarian jazz 4, Bulgarian hip hop 3 | food: Shopska salad 39, banitsa 27, Cozonac 25
  HRV: ["music", "Klapa"], // Croatia · ok (30)
  //   alt music: klapa 30, bećarac 16, ojkanje 12 | food: licitar 29, Pinca 16, Zagorski štrukli 14 | sport: Sinjska alka 21, Picigin 12
  CYP: ["food", "Halloumi"], // Cyprus · fixed, was Souvlaki (food, 44)
  //   alt music: Byzantine chant 0 | food: Souvlaki 44, sarma 27, Afelia 13 | sport: Pilotta 2
  CZE: ["music", "Polka"], // Czechia · fixed, was meatloaf (food, 42); began in Bohemia
  //   alt music: redowa 8, Czech hip hop 4 | food: meatloaf 42, Buchteln 29, trdelník 26
  DNK: ["food", "Smørrebrød"], // Denmark · ok (31)
  //   alt music: bubblegum dance 8, Danish jazz 4, Danish folk music 3 | food: smørrebrød 31, Danish 26, rødgrød 25 | sport: Brede Mette 3, Hahndreier 2, school chess 1
  EST: ["music", "Seto leelo"], // Estonia · ok (24)
  //   alt music: seto leelo 24, Estonian folk music 3 | food: egg butter 19, Sepik 14, Mulgikapsad 12 | sport: Kiiking 17
  FIN: ["tradition", "Sauna"], // Finland · fixed, was black metal (music, 71); UNESCO intangible heritage
  //   alt music: black metal 71, viking metal 44, humppa 17 | food: kalakukko 34, Karelian pasty 31, semla 30 | sport: pesäpallo 30, Jukola relay 12, folkrace 8
  FRA: ["food", "Ratatouille"], // France · ok (76)
  //   alt music: bourrée 32, Gypsy jazz 30, grand opera 30 | food: ratatouille 76, croissant 75, French toast 73 | sport: parkour 75, pétanque 53, minuet 50
  DEU: ["food", "Bratwurst"], // Germany · fixed, was hamburger (food, 118)
  //   alt music: thrash metal 71, trance 59, industrial metal 55 | food: hamburger 118, hot dog 90, marzipan 69 | sport: academic fencing 23, Autoball 7, Treibball 4
  GRC: ["food", "Moussaka"], // Greece · ok (75)
  //   alt music: Rebetiko 39, laïko 19, Greek folk music 5 | food: moussaka 75, tzatziki 59, Greek salad 57 | sport: Korres P4 2, Vida 1
  HUN: ["food", "Goulash"], // Hungary · fixed, was strudel (food, 54)
  //   alt music: Hungarian rock 4, Hungarian metal 2, Hungarian hip hop 2 | food: strudel 54, lángos 43, Dobos torte 39 | sport: teqball 33, baranta 3, Qatch 2
  ISL: ["food", "Hákarl"], // Iceland · ok (34)
  //   alt music: Icelandic hip hop 2 | food: Hákarl 34, þorramatur 17, Vínarterta 12
  IRL: ["sport", "Gaelic football"], // Ireland · ok (56)
  //   alt music: jig 27, Irish folk music 19, reel 15 | food: Irish stew 32, shepherd's pie 29, colcannon 28 | sport: Gaelic football 56, hurling 53, croquet 48
  ITA: ["food", "Pizza"], // Italy · ok (168)
  //   alt music: oratorio 65, tarantella 44, toccata 41 | food: pizza 168, spaghetti 94, tiramisu 83 | sport: Briscola 21, boule lyonnaise 11, palla 5
  XKX: null, // Kosovo · none
  LVA: ["music", "Daina"], // Latvia · ok (20)
  //   alt music: daina 20, Latvian rock 3 | food: Alexandertorte 13, Sklandrausis 13, rupjmaize 12 | sport: zole 6
  LIE: null, // Liechtenstein · none
  LTU: ["food", "Cepelinai"], // Lithuania · ok (34)
  //   alt music: sutartinė 10, daina 5, slap house 5 | food: cepelinai 34, wafer cookie 19, Kugelis 17 | sport: Ritinis 8
  LUX: ["food", "Bouneschlupp"], // Luxembourg · check: barely known (9)
  //   alt music: Luxembourgish jazz 0 | food: Bouneschlupp 9, feiersténgszalot 2, Rieslingspaschtéit 1
  MLT: ["food", "Ftira"], // Malta · ok (22)
  //   alt music: għana 10 | food: ftira 22, Maltesers 22, pastizz 18
  MDA: ["food", "Mămăligă"], // Moldova · check: shared with Romania (35)
  //   alt music: colindă 12, lăutărească music 4 | food: mămăligă 35, paska 30, Cozonac 25
  MCO: ["food", "Barbajuan"], // Monaco · ok (14)
  //   alt food: Barbajuan 14
  MNE: ["food", "Njeguška pršuta"], // Montenegro · check: barely known (9)
  //   alt music: Albanian hip hop 3 | food: Njeguška pršuta 9, Creamy porridge 1
  NLD: ["food", "Stroopwafel"], // Netherlands · fixed, was krumkake (food, 23)
  //   alt music: tambu music 7 | food: krumkake 23, krentenwegge 1
  MKD: ["food", "Pinđur"], // North Macedonia · ok (20)
  //   alt music: čalgija 4, Albanian hip hop 3 | food: Pinđur 20, Širden 13, Pastrmajlija 11
  NOR: ["music", "Black metal"], // Norway · ok (71)
  //   alt music: black metal 71, viking metal 44, morna 29 | food: lutefisk 34, krumkake 23, Fårikål 22 | sport: glima 24, Basse 5, tour skating 4
  POL: ["music", "Mazurka"], // Poland · ok (55)
  //   alt music: mazurka 55, krakowiak 34, disco polo 21 | food: bagel 53, bigos 52, pierogi 49 | sport: SZD-50 Puchacz 8, Pan 5, Dupa Biskupa 2
  PRT: ["music", "Fado"], // Portugal · fixed, was marmalade (food, 69); or pastel de nata
  //   alt music: fado 57, Latin pop 36, Latin music 15 | food: marmalade 69, pastel de nata 42, feijoada 38 | sport: Jogo do Pau 15, Capeia Arraiana 4
  ROU: ["food", "Mămăligă"], // Romania · check: shared with Moldova (35)
  //   alt music: doina 30, manele 20, colindă 12 | food: mămăligă 35, paska 30, Mititei 26 | sport: oină 11
  SMR: ["food", "Torta Tre Monti"], // San Marino · ok (10)
  //   alt food: Torta Tre Monti 10, verretta 1
  SRB: ["food", "Pljeskavica"], // Serbia · ok (33)
  //   alt music: ojkanje 12, Serbian hip-hop 4, čalgija 4 | food: Pljeskavica 33, Gibanica 28, Pinđur 20 | sport: Narodno rvanje 1
  SVK: ["food", "Bryndzové halušky"], // Slovakia · ok (34)
  //   alt music: Slovak hip hop 3, Slovak folk music 2 | food: Bryndzové halušky 34, Liptauer 28, wafer cookie 19
  SVN: ["food", "Prekmurska gibanica"], // Slovenia · ok (19)
  //   alt music: Alpine folk music 5, Slovenian hip hop 5, narodnozabavna glasba 3 | food: Prekmurska gibanica 19, Potica 16, Fusi 10
  ESP: ["music", "Flamenco"], // Spain · ok (112)
  //   alt music: flamenco 112, pasodoble 47, zarzuela 40 | food: paella 74, marzipan 69, gazpacho 68 | sport: jai alai 27, bossaball 21, Canarian wrestling 15
  SWE: ["food", "Smörgåsbord"], // Sweden · fixed, was black metal (music, 71)
  //   alt music: black metal 71, melodic death metal 54, viking metal 44 | food: cinnamon roll 51, surströmming 42, gravlax 34 | sport: modern pentathlon 71, boccia 42, plogging 29
  CHE: ["food", "Fondue"], // Switzerland · fixed, was muesli (food, 54); or muesli
  //   alt music: extreme metal 41, Guggenmusik 8, Alpine folk music 5 | food: muesli 54, rösti 47, Toblerone 46 | sport: tchoukball 22, Schwingen 18, Jass 12
  UKR: ["food", "Borscht"], // Ukraine · fixed, was pierogi (food, 49); UNESCO lists Ukrainian borscht culture; also eaten across Eastern Europe
  //   alt music: music of Ukraine 21, Kolomyjka 17, koliadka 17 | food: pierogi 49, custard 48, varenyky 41 | sport: UA Steel League 1, hopak-kolom 1
  GBR: ["sport", "Football"], // United Kingdom · fixed, was rock music (music, 161); rules first written in England
  //   alt music: rock music 161, pop music 135, heavy metal music 107 | food: cookie 72, chocolate brownie 59, chicken tikka masala 49 | sport: netball 60, rugby sevens 58, catch wrestling 16
  VAT: null, // Vatican City · none

  // ---------- North America ----------
  AIA: null, // Anguilla · none
  ATG: ["food", "Fungee and pepperpot"], // Antigua and Barbuda · fixed, was brown stew chicken (food, 4)
  //   alt music: benna 2 | food: brown stew chicken 4
  ABW: ["music", "Tambu music"], // Aruba · check: tambu is mainly Curaçao's (7)
  //   alt music: tambu music 7
  BHS: ["tradition", "Junkanoo"], // Bahamas · fixed, was goombay (music, 3)
  //   alt music: goombay 3, Bahamian rhyming spiritual 1
  BRB: ["food", "Cou-cou and flying fish"], // Barbados · fixed, was brown stew chicken (food, 4)
  //   alt food: brown stew chicken 4
  BLZ: ["music", "Punta"], // Belize · check: shared with Honduras (Garifuna) (13)
  //   alt music: punta 13, punta rock 5, brukdown 3 | food: chimole 3
  BMU: ["food", "Bermuda fish chowder"], // Bermuda · ok (10)
  //   alt food: Bermuda fish chowder 10
  "BQ-BO": null, // Bonaire · none
  VGB: ["food", "Dumb bread"], // British Virgin Islands · check: barely known (2)
  //   alt food: Dumb bread 2
  CAN: ["sport", "Ice hockey"], // Canada · ok (113)
  //   alt music: thrash metal 71, metalcore 51, post-rock 48 | food: peanut butter 66, Hawaiian pizza 40, McFlurry 27 | sport: ice hockey 113, short-track speed skating 57, Canadian football 42
  CYM: null, // Cayman Islands · none
  CRI: ["food", "Gallo pinto"], // Costa Rica · fixed, was ropa vieja (food, 14); also Nicaragua
  //   alt music: swing criollo 3 | food: ropa vieja 14, Casado 10, olla de carne 2
  CUB: ["music", "Habanera"], // Cuba · ok (27)
  //   alt music: habanera 27, bolero 26, son cubano 25 | food: ropa vieja 14, frita 7, medianoche 6
  CUW: ["music", "Tambu music"], // Curaçao · check: barely known (7)
  //   alt music: tambu music 7, ritmo kombina 2, seú 2
  DMA: ["music", "Bouyon"], // Dominica · fixed, was Pelau (food, 7)
  //   alt music: cadence-lypso 3, bouyon 2, Bouyon soca 1 | food: Pelau 7, brown stew chicken 4
  DOM: ["music", "Bachata"], // Dominican Republic · ok (38)
  //   alt music: bachata 38, merengue 36, Dominican dembow 5 | food: chimichurri burger 6, Bizcocho Dominicano 5, Moro de guandules 4
  SLV: ["food", "Pupusa"], // El Salvador · ok (25)
  //   alt music: xuc 4, cumbia salvadoreña 2 | food: pupusa 25, Curtido 8, Sopa de pata 5
  GRL: ["food", "Suaasat"], // Greenland · ok (13)
  //   alt music: Inuit music 6 | food: Suaasat 13
  GRD: ["food", "Oil down"], // Grenada · fixed, was brown stew chicken (food, 4)
  //   alt food: brown stew chicken 4
  GLP: ["music", "Gwoka"], // Guadeloupe · fixed, was Pelau (food, 7); UNESCO intangible heritage
  //   alt food: Pelau 7
  GTM: ["food", "Fiambre"], // Guatemala · check: barely known (6)
  //   alt music: punta rock 5, Guatemalan rock 3, Paranda 1 | food: Fiambre 6, kak'ik 5, Hilachas 3
  HTI: ["food", "Soup joumou"], // Haiti · ok (21)
  //   alt music: konpa 16, cadence rampa 6, rara 6 | food: soup joumou 21, griot 11, Haitian patty 2 | sport: Bezig 1
  HND: ["music", "Punta"], // Honduras · check: shared with Belize (Garifuna) (13)
  //   alt music: punta 13, punta rock 5 | food: Tamalito de maíz con frijoles 9, pan de coco 1
  JAM: ["music", "Reggae"], // Jamaica · ok (124)
  //   alt music: reggae 124, ska 67, drum and bass 49 | food: ackee and saltfish 20, Jamaican patty 14, coco bread 8
  MTQ: ["music", "Bèlè"], // Martinique · fixed
  MEX: ["food", "Taco"], // Mexico · ok (73)
  //   alt music: mariachi 42, nu jazz 24, ranchera 19 | food: taco 73, burrito 59, nachos 56 | sport: padel 42, Charreada 13
  MSR: ["food", "Goat water"], // Montserrat · check: barely known (4)
  //   alt food: goat water 4
  NIC: ["food", "Nacatamal"], // Nicaragua · ok (10)
  //   alt music: Palo de Mayo 4, Jamaquello 2, son nica 1 | food: Nacatamal 10, Güirila 5, Vaho 4
  PAN: ["food", "Sancocho"], // Panama · fixed, was cumbia (music, 34); also Colombia and the Caribbean
  //   alt music: cumbia 34, reggae en Español 5, tamborito 5 | food: ropa vieja 14
  PRI: ["music", "Reggaeton"], // Puerto Rico · ok (56)
  //   alt music: reggaeton 56, Danza 7, alternative reggaeton 3 | food: Mofongo 12, jibarito 8, Pastelón 4
  BLM: null, // Saint Barthélemy · none
  KNA: null, // Saint Kitts and Nevis · none
  LCA: ["food", "Green fig and saltfish"], // Saint Lucia · fixed, was brown stew chicken (food, 4)
  //   alt music: Jwé 1 | food: brown stew chicken 4
  MAF: null, // Saint Martin · none
  SPM: null, // Saint Pierre and Miquelon · none
  VCT: null, // Saint Vincent and the Grenadines · none
  SXM: null, // Sint Maarten · none
  TTO: ["music", "Calypso"], // Trinidad and Tobago · ok (38)
  //   alt music: calypso 38, soca music 23, chutney music 10 | food: Aloo pie 12, doubles 8, Pelau 7
  TCA: null, // Turks and Caicos Islands · none
  USA: ["sport", "Basketball"], // United States of America · ok (219)
  //   alt music: jazz 181, rock music 161, blues 139 | food: hamburger 118, hot dog 90, pancake 67 | sport: basketball 219, volleyball 164, baseball 159
  VIR: ["food", "Dumb bread"], // United States Virgin Islands · check: barely known (2)
  //   alt food: Dumb bread 2

  // ---------- Oceania ----------
  ASM: null, // American Samoa · none
  AUS: ["sport", "Australian rules football"], // Australia · ok (68)
  //   alt music: ska 67, noise rock 40, unblack metal 25 | food: lamington 25, frog cake 21, Anzac biscuit 19 | sport: Australian rules football 68, Super Rugby 31, life saving as a sport 14
  COK: ["music", "Himene tarava"], // Cook Islands · check: barely known (2)
  //   alt music: Himene tarava 2, Imene metua 1
  FJI: ["sport", "Cibi"], // Fiji · ok (10)
  //   alt music: vude 0, sigidrigi 0 | food: tavioka 1 | sport: Cibi 10
  PYF: null, // French Polynesia · none
  GUM: ["food", "Kelaguen"], // Guam · check: barely known (5)
  //   alt food: Kelaguen 5, Kalamai 4, Latiya 3
  KIR: null, // Kiribati · none
  MHL: ["food", "Chukuchuk"], // Marshall Islands · check: barely known (4)
  //   alt food: Chukuchuk 4
  FSM: null, // Micronesia · none
  NRU: ["music", "Music of Nauru"], // Nauru · check: generic (4)
  //   alt music: music of Nauru 4
  NCL: ["food", "Bougna"], // New Caledonia · check: barely known (6)
  //   alt food: Bougna 6
  NZL: ["tradition", "Haka"], // New Zealand · fixed, was pavlova (food, 38); pavlova is claimed by Australia too
  //   alt music: Kapa haka 8, Dunedin sound 7, New Zealand hip-hop 3 | food: pavlova 38, Mānuka honey 18, meat pie 12 | sport: Super Rugby 31, life saving as a sport 14, Flesh & Blood 5
  NIU: ["food", "Takihi"], // Niue · check: barely known (5)
  //   alt music: tame 1 | food: Takihi 5
  PLW: ["food", "Fruit bat soup"], // Palau · check: barely known (1)
  //   alt food: fruit bat soup 1, Fruit Bat Soup 1
  PNG: null, // Papua New Guinea · none
  WSM: ["sport", "Siva Tau"], // Samoa · ok (11)
  //   alt food: Poi 2, Pani Popo 0 | sport: Siva Tau 11
  SLB: null, // Solomon Islands · none
  TKL: null, // Tokelau · none
  TON: ["sport", "Kailao"], // Tonga · ok (10)
  //   alt sport: kailao 10, Sipi tau 0
  TUV: ["music", "Fakanau"], // Tuvalu · check: barely known (3)
  //   alt music: Fakanau 3, Fakaseasea 2, Fatele 2 | sport: Te ano 3
  VUT: null, // Vanuatu · none
  WLF: ["sport", "Sipi tau"], // Wallis and Futuna · check: barely known (0)
  //   alt sport: Sipi tau 0

  // ---------- South America ----------
  ARG: ["music", "Tango"], // Argentina · fixed, was dulce de leche (food, 46); shared with Uruguay
  //   alt music: milonga 28, chamamé 21, chacarera 18 | food: dulce de leche 46, asado 34, choripán 16 | sport: pelota paleta 2
  BOL: ["food", "Salteña"], // Bolivia · fixed, was chacarera (music, 18)
  //   alt music: chacarera 18, cueca 16, zamba 14 | food: Halls 15, salteña 13, Marraqueta 13 | sport: Fighting Cholitas 4
  BRA: ["music", "Samba"], // Brazil · ok (97)
  //   alt music: samba 97, bossa nova 63, lambada 37 | food: dulce de leche 46, moqueca 25, brigadeiro 24 | sport: capoeira 71, Brazilian jiu-jitsu 56, footvolley 22
  CHL: ["music", "Cueca"], // Chile · ok (16)
  //   alt music: cueca 16, zamba 14, carnavalito 8 | food: mote con huesillo 15, Barros Luco 15, completo 14 | sport: Hako 4, Myths and Legends 3, vals chilote 1
  COL: ["music", "Cumbia"], // Colombia · fixed, was arepa (food, 40)
  //   alt music: cumbia 34, Vallenato 29, bambuco 17 | food: arepa 40, Ajiaco 21, wafer cookie 19 | sport: Zumba 39
  ECU: ["music", "Pasillo"], // Ecuador · ok (14)
  //   alt music: pasillo 14, Ecuadorian rock 4, albazo 3 | food: Fanesca 12, Encebollado nació en Guayaquil, en los astilleros y puertos de la ciudad de Guayaquil. 10, Guagua de pan 6
  FLK: null, // Falkland Islands · none
  GUF: null, // French Guiana · none
  GUY: ["food", "Pepperpot"], // Guyana · fixed, was Pholourie (food, 6)
  //   alt food: Pholourie 6, Fried bake 2, Indigenous Chocolate 0
  PRY: ["food", "Chipa"], // Paraguay · ok (20)
  //   alt music: cachaca 4, Paraguayan rock 1 | food: chipa 20, Mbejú paraguayo 13, kosereva 10
  PER: ["food", "Ceviche"], // Peru · ok (47)
  //   alt music: cueca 16, marinera 14, zamba 14 | food: ceviche 47, salchipapa 18, anticucho 18 | sport: Peruvian waltz 7
  SUR: ["music", "Kaseko"], // Suriname · check: barely known (9)
  //   alt music: kaseko 9, baithak gana 6, Banamba 3 | food: Pholourie 6, Pom 5 | sport: troefcall 2
  URY: ["sport", "Futsal"], // Uruguay · ok (78)
  //   alt music: milonga 28, Argentine tango 16, Uruguayan rock 6 | food: dulce de leche 46, Chivito 22, pastafrola 13 | sport: futsal 78
  VEN: ["food", "Arepa"], // Venezuela · ok (40)
  //   alt music: bambuco 17, joropo 16, gaita zuliana 7 | food: arepa 40, hallaca 19, Cachapa 16
};
