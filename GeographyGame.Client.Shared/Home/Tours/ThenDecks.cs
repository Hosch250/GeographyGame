namespace GeographyGame.Client.Home.Tours;

/// <summary>
/// How each deck of the Grand Tour's past looks: its icon, a line about it, where its facts come from, why they're thin
/// when they are, and today's deck it links to. The tree itself
/// (parents, years, built decks) comes from the API (HistoryTree.cs).
/// </summary>
public sealed record ThenLook {
  public required string Icon { get; init; }
  public required string Blurb { get; init; }
  /// <summary>Where the deck's facts come from.</summary>
  public string? Src { get; init; }
  /// <summary>Why the deck's facts are thin: it shows a ? badge.</summary>
  public string? Thin { get; init; }
  /// <summary>The name of today's deck on the same place, which the panel links to. It never gates anything.</summary>
  public string? Today { get; init; }
}

public sealed record ThenRegions {
  public required string Icon { get; init; }
  public required string Color { get; init; }
}

public static class ThenDecks {
  /// <summary>The past's regions: they group the decks and give no visas.</summary>
  public static readonly IReadOnlyDictionary<string, ThenRegions> ThenRegions = new Dictionary<string, ThenRegions> {
    ["na"] = new ThenRegions { Icon = "🦬", Color = "#e8823a" },
    ["sa"] = new ThenRegions { Icon = "🦙", Color = "#2f9e72" },
    ["eu"] = new ThenRegions { Icon = "🏰", Color = "#4f7fd1" },
    ["af"] = new ThenRegions { Icon = "🦁", Color = "#c99a2e" },
    ["as"] = new ThenRegions { Icon = "🏯", Color = "#d65a5a" },
    ["oc"] = new ThenRegions { Icon = "🦘", Color = "#8a6bd1" },
  };

  public static readonly IReadOnlyDictionary<string, ThenLook> ThenLooks = new Dictionary<string, ThenLook> {
    ["greece431"] = new ThenLook { Icon = "🏛️", Blurb = "The city-states and leagues on the eve of the Peloponnesian War, from Sicily to Ionia.", Src = "Thucydides; the Athenian tribute lists" },
    ["rom117"] = new ThenLook { Icon = "🦅", Blurb = "Its widest extent under Trajan: about 45 provinces from Britannia to Mesopotamia.", Src = "Pleiades gazetteer; the Barrington Atlas" },
    ["byz1025"] = new ThenLook { Icon = "☦️", Blurb = "The themes at the death of Basil II, the empire's medieval high point." },
    ["eu1453"] = new ThenLook { Icon = "👑", Blurb = "The kingdoms in the year Constantinople fell and the Hundred Years' War ended." },
    ["eu1648"] = new ThenLook { Icon = "🕊️", Blurb = "The map the Peace of Westphalia drew: the Dutch Republic and the Swiss go free, the Empire splits into hundreds of states.", Thin = "Hundreds of tiny states. Tiles would have to group them, by Imperial Circle for example." },
    ["eu1914"] = new ThenLook { Icon = "🎩", Blurb = "The empires on the eve of the First World War: Austria-Hungary, Russia, Germany and the Ottomans." },
    ["athens430"] = new ThenLook { Icon = "🦉", Blurb = "Pericles' city: the new Parthenon, the Agora, the Pnyx and the Long Walls to Piraeus.", Today = "Athens" },
    ["pompeii"] = new ThenLook { Icon = "🏺", Blurb = "The Forum, the baths, the theatres and the amphitheatre, the year Vesuvius buried them.", Src = "Excavation plans" },
    ["rome117"] = new ThenLook { Icon = "🏟️", Blurb = "Trajan's Forum just finished, the Colosseum, the Circus Maximus and the baths.", Today = "Rome" },
    ["londinium"] = new ThenLook { Icon = "🛡️", Blurb = "The Roman city rebuilt after Boudica's fire: the forum, the bridge and the Cripplegate fort.", Today = "London" },
    ["const537"] = new ThenLook { Icon = "⛪", Blurb = "Hagia Sophia is dedicated; the Hippodrome, the Great Palace and the Theodosian Walls.", Today = "Istanbul" },
    ["bruges1400"] = new ThenLook { Icon = "🧵", Blurb = "The Hanse's market at the Waterhalle, the Belfry and the Zwin inlet to the sea." },
    ["florence1490"] = new ThenLook { Icon = "🎨", Blurb = "Lorenzo de' Medici's city: Brunelleschi's dome, the Medici palace and the workshops." },
    ["venice1500"] = new ThenLook { Icon = "🚣", Blurb = "Jacopo de' Barbari's bird's-eye view: the whole city in one woodcut, the same year." },
    ["amsterdam1650"] = new ThenLook { Icon = "🌷", Blurb = "The Golden Age canal ring, the new Town Hall and the VOC's wharves.", Today = "Amsterdam" },
    ["london1666"] = new ThenLook { Icon = "🔥", Blurb = "The plague year and the Great Fire, street by street.", Today = "London" },
    ["paris1789"] = new ThenLook { Icon = "⚜️", Blurb = "The Bastille, the Palais-Royal and the new customs wall of the Farmers-General.", Today = "Paris" },
    ["vienna1900"] = new ThenLook { Icon = "🎻", Blurb = "The Ringstrasse, the Secession and the coffee houses.", Today = "Austria" },
    ["stpete1913"] = new ThenLook { Icon = "🛷", Blurb = "The capital at the Romanovs' three-hundredth anniversary.", Today = "St Petersburg" },
    ["tenthousand"] = new ThenLook { Icon = "🗡️", Blurb = "Xenophon's Greeks fight their way home from Babylon to the Black Sea.", Src = "Xenophon, Anabasis" },
    ["hadrianswall"] = new ThenLook { Icon = "🧱", Blurb = "Coast to coast along the new frontier, fort by fort and milecastle by milecastle.", Today = "London" },
    ["francigena990"] = new ThenLook { Icon = "🥾", Blurb = "Archbishop Sigeric's 80 stops on his walk home from Rome to Canterbury.", Src = "Sigeric's itinerary" },
    ["camino1140"] = new ThenLook { Icon = "🐚", Blurb = "The pilgrims' guide in the Codex Calixtinus, the first guidebook, with its warnings about bad water and worse innkeepers.", Src = "Codex Calixtinus, book 5", Today = "Camino de Santiago" },
    ["hannibal"] = new ThenLook { Icon = "🐘", Blurb = "Carthago Nova over the Pyrenees and the Alps to the Trebia.", Src = "Polybius; Livy" },
    ["amber60"] = new ThenLook { Icon = "🟠", Blurb = "Pliny's knight, sent from Carnuntum to the Baltic to buy amber for Nero's games.", Src = "Pliny, Natural History 37" },
    ["vikingeast"] = new ThenLook { Icon = "🪓", Blurb = "Birka to Novgorod and Kyiv, then down the Dnieper to Constantinople." },
    ["norse1000"] = new ThenLook { Icon = "⛵", Blurb = "Norway, the Faroes, Iceland, Greenland and Vinland." },
    ["hanse1400"] = new ThenLook { Icon = "⚓", Blurb = "Lübeck, Bergen, Visby, Novgorod, Bruges and London by sea." },
    ["grandtour1770"] = new ThenLook { Icon = "🎒", Blurb = "The original: a young lord's year from London and Paris over the Alps to Rome and Naples.", Today = "Grand Tour of Europe" },
    ["persia500"] = new ThenLook { Icon = "🏹", Blurb = "The satrapies Darius lists at Behistun, from the Aegean to the Indus.", Src = "The Behistun inscription; Herodotus" },
    ["tang742"] = new ThenLook { Icon = "🐉", Blurb = "The prefectures of the census of 742, at the dynasty's height.", Src = "China Historical GIS" },
    ["ming1420"] = new ThenLook { Icon = "🏮", Blurb = "The provinces in the year Beijing became the capital.", Src = "China Historical GIS" },
    ["japan1600"] = new ThenLook { Icon = "⛩️", Blurb = "68 provinces whose borders held for a thousand years, the year of Sekigahara." },
    ["mongol1279"] = new ThenLook { Icon = "🐎", Blurb = "The largest land empire there has been, the year the Song fell.", Thin = "Only four khanates at the top. A swap game needs about 40 linked pieces, so it would have to use the smaller appanages, which are poorly mapped." },
    ["india1520"] = new ThenLook { Icon = "🐅", Blurb = "Vijayanagara, the Delhi Sultanate, the Deccan sultanates and the Rajput kingdoms, six years before the Mughals." },
    ["abbasid850"] = new ThenLook { Icon = "🌙", Blurb = "The provinces from Ifriqiya to Khurasan, ruled from Samarra." },
    ["ottoman1683"] = new ThenLook { Icon = "🕌", Blurb = "The eyalets at their widest, the year of the second siege of Vienna." },
    ["babylon570"] = new ThenLook { Icon = "🧿", Blurb = "Nebuchadnezzar's city: the Ishtar Gate, the Processional Way and the ziggurat Etemenanki." },
    ["persepolis480"] = new ThenLook { Icon = "🗿", Blurb = "The Apadana's stairways of tribute bearers and the Gate of All Nations.", Today = "Iran" },
    ["changan742"] = new ThenLook { Icon = "🏯", Blurb = "The world's largest city: 108 walled wards, the East and West Markets, the Great Wild Goose Pagoda.", Today = "Xi'an" },
    ["kaifeng1120"] = new ThenLook { Icon = "📜", Blurb = "The Song capital, painted scroll-length in Along the River During the Qingming Festival." },
    ["beijing1420"] = new ThenLook { Icon = "🐲", Blurb = "The Forbidden City finished, the Temple of Heaven and the new walls.", Today = "Beijing" },
    ["nara752"] = new ThenLook { Icon = "🦌", Blurb = "The eye-opening of the Great Buddha at Tōdai-ji." },
    ["heian1000"] = new ThenLook { Icon = "🌸", Blurb = "Kyoto in the time of The Tale of Genji and The Pillow Book.", Today = "Kyoto" },
    ["edo1850"] = new ThenLook { Icon = "🎎", Blurb = "The shogun's castle town: Nihonbashi, the kabuki theatres and the Yoshiwara.", Today = "Tokyo" },
    ["karakorum1254"] = new ThenLook { Icon = "⛺", Blurb = "William of Rubruck's visit: the silver tree fountain, the two quarters and the twelve temples.", Src = "William of Rubruck" },
    ["khanbaliq1290"] = new ThenLook { Icon = "🐫", Blurb = "Kublai Khan's capital, as Marco Polo described it.", Today = "Beijing" },
    ["samarkand1404"] = new ThenLook { Icon = "💠", Blurb = "Timur's city as the envoy Clavijo saw it, with the Bibi-Khanym mosque going up.", Src = "Ruy González de Clavijo" },
    ["hampi1520"] = new ThenLook { Icon = "🛕", Blurb = "Domingo Paes found it \"as large as Rome\": the bazaars, the Vittala temple and the elephant stables.", Src = "Domingo Paes" },
    ["fatehpur1580"] = new ThenLook { Icon = "🧱", Blurb = "Akbar's red sandstone capital, lived in for only fourteen years.", Today = "Agra" },
    ["baghdad800"] = new ThenLook { Icon = "📚", Blurb = "Harun al-Rashid's Round City and the House of Wisdom.", Thin = "Nothing of the Round City survives and its exact site is lost under the modern city, so the plan would come from written sources alone." },
    ["samarra850"] = new ThenLook { Icon = "🌀", Blurb = "The caliphs' capital for fifty years: the spiral minaret, the palaces and the racecourses." },
    ["istanbul1683"] = new ThenLook { Icon = "🕌", Blurb = "The Süleymaniye, Topkapı Palace and the Grand Bazaar.", Today = "Istanbul" },
    ["isfahan1650"] = new ThenLook { Icon = "💙", Blurb = "Shah Abbas's \"half the world\": the great square, the bridges and the bazaar.", Today = "Iran" },
    ["angkor1296"] = new ThenLook { Icon = "🪷", Blurb = "Zhou Daguan's year-long stay: the Bayon, Angkor Wat and the great reservoirs.", Src = "Zhou Daguan", Today = "Cambodia" },
    ["oku1689"] = new ThenLook { Icon = "🐸", Blurb = "Bashō's walk north from Edo, with a haiku at the stops.", Src = "Matsuo Bashō" },
    ["tokaido1832"] = new ThenLook { Icon = "🗻", Blurb = "Hiroshige's fifty-three stations from Edo to Kyoto.", Today = "Tokyo" },
    ["royalroad"] = new ThenLook { Icon = "🏇", Blurb = "Sardis to Susa by the king's relay posts: Herodotus counts 111 stations.", Src = "Herodotus 5.52" },
    ["alexander"] = new ThenLook { Icon = "⚔️", Blurb = "Pella to Egypt, Babylon, Persepolis and the Indus." },
    ["xuanzang629"] = new ThenLook { Icon = "📿", Blurb = "A monk slips out of Chang'an and crosses the deserts and the Hindu Kush to Nalanda.", Src = "Great Tang Records on the Western Regions" },
    ["marcopolo1271"] = new ThenLook { Icon = "🧭", Blurb = "Venice to Kublai Khan's court and home by sea.", Thin = "Some of his stops are hard to place, and a few historians doubt parts of the story." },
    ["ibnbattuta1325"] = new ThenLook { Icon = "🧳", Blurb = "Tangier to Mecca, Delhi and China: thirty years on the road.", Src = "The Rihla" },
    ["zhenghe1413"] = new ThenLook { Icon = "🚢", Blurb = "The treasure fleet from Nanjing to Hormuz, with a giraffe on the way home." },
    ["egypt1250"] = new ThenLook { Icon = "🐊", Blurb = "The 42 nomes of Upper and Lower Egypt under Ramesses II." },
    ["mali1324"] = new ThenLook { Icon = "🪙", Blurb = "Mansa Musa's empire, from the Atlantic to the Niger bend.", Thin = "Its provinces are poorly recorded and the capital's site is unknown. Written sources are mostly Arabic travellers' accounts; the rest is oral tradition." },
    ["amarna1340"] = new ThenLook { Icon = "☀️", Blurb = "Akhenaten's city of the sun, built and abandoned within twenty years: an ancient city with a single date." },
    ["thebes1250"] = new ThenLook { Icon = "🐏", Blurb = "Karnak, Luxor and the Ramesseum, with the Valley of the Kings across the river.", Today = "Luxor" },
    ["alexandria200"] = new ThenLook { Icon = "🗼", Blurb = "The Pharos, the Library and the Museum.", Thin = "Much of the ancient city is under the modern one or under the harbour." },
    ["aksum350"] = new ThenLook { Icon = "🪨", Blurb = "The stelae field and King Ezana's coins, the years Aksum turned Christian.", Today = "Ethiopia" },
    ["lalibela1200"] = new ThenLook { Icon = "✝️", Blurb = "Eleven churches carved down into the rock.", Today = "Ethiopia" },
    ["kilwa1331"] = new ThenLook { Icon = "🌊", Blurb = "Ibn Battuta's \"one of the most beautiful cities in the world\": the Great Mosque and the Husuni Kubwa palace." },
    ["cairo1340"] = new ThenLook { Icon = "🏙️", Blurb = "Mamluk Cairo, the largest city west of China: the Citadel, the madrasas and the markets.", Today = "Cairo" },
    ["zimbabwe1400"] = new ThenLook { Icon = "🏰", Blurb = "The Great Enclosure and the Hill Complex.", Thin = "Known from archaeology only: no writing tells us what its people called its buildings." },
    ["timbuktu1510"] = new ThenLook { Icon = "🏜️", Blurb = "Leo Africanus's visit: the Djinguereber and Sankore mosques and the book trade.", Src = "Leo Africanus" },
    ["benin1668"] = new ThenLook { Icon = "🗡️", Blurb = "The great walls and the palace with its bronze plaques, as Dapper's book described them." },
    ["nile1250"] = new ThenLook { Icon = "🌾", Blurb = "Memphis to Thebes and Abu Simbel by river." },
    ["musa1324"] = new ThenLook { Icon = "💰", Blurb = "To Cairo and Mecca with so much gold that its price fell for years.", Thin = "Its starting point, the capital, has never been found." },
    ["swahili1331"] = new ThenLook { Icon = "⛵", Blurb = "Mogadishu, Mombasa and Kilwa by dhow.", Src = "The Rihla" },
    ["goldroad1352"] = new ThenLook { Icon = "🐪", Blurb = "Ibn Battuta's crossing from Sijilmasa by the salt mines of Taghaza to Walata and the Niger.", Src = "The Rihla" },
    ["meso1519"] = new ThenLook { Icon = "🐆", Blurb = "The Aztec tribute provinces of the Codex Mendoza, and the states that stayed free: Tlaxcala, the Tarascans and the Maya.", Src = "Codex Mendoza" },
    ["usa1861"] = new ThenLook { Icon = "⭐", Blurb = "The states and territories the year the Civil War began." },
    ["teotihuacan450"] = new ThenLook { Icon = "🔺", Blurb = "The Avenue of the Dead and the pyramids, at the city's height.", Thin = "Its own names are lost. Its streets and pyramids carry the names the Aztecs gave them centuries later." },
    ["tikal750"] = new ThenLook { Icon = "🐒", Blurb = "Mutal, a Maya city at its height: the temples of the Great Plaza." },
    ["chichen1000"] = new ThenLook { Icon = "🐍", Blurb = "El Castillo, the ball court and the sacred cenote.", Today = "Cancún" },
    ["tenochtitlan1519"] = new ThenLook { Icon = "🛶", Blurb = "The island city in the year the Spanish arrived.", Today = "Mexico City" },
    ["cahokia1100"] = new ThenLook { Icon = "🌽", Blurb = "Monks Mound, Woodhenge and the Grand Plaza.", Thin = "Known from archaeology only, so its places would carry archaeologists' names." },
    ["mesaverde1250"] = new ThenLook { Icon = "🏠", Blurb = "Cliff Palace and Spruce Tree House, a generation before they were left.", Today = "Santa Fe" },
    ["newamsterdam1660"] = new ThenLook { Icon = "🏘️", Blurb = "The Castello Plan: every house in town, drawn the same year.", Today = "New York" },
    ["boston1775"] = new ThenLook { Icon = "🫖", Blurb = "The year of Lexington and Bunker Hill." },
    ["philly1776"] = new ThenLook { Icon = "🔔", Blurb = "Independence Hall, the City Tavern and Franklin's print shop." },
    ["sf1849"] = new ThenLook { Icon = "⛏️", Blurb = "The Gold Rush town of tents and abandoned ships.", Today = "San Francisco" },
    ["oregon1846"] = new ThenLook { Icon = "🐂", Blurb = "Independence to Oregon City by Chimney Rock and South Pass." },
    ["chilkoot1898"] = new ThenLook { Icon = "🏔️", Blurb = "The Klondike stampeders' climb from Dyea, each with a ton of goods." },
    ["chisholm1871"] = new ThenLook { Icon = "🐂", Blurb = "Longhorns from San Antonio to the Abilene railhead, across the Red River and Indian Territory.", Today = "Texas" },
    ["lewisclark1804"] = new ThenLook { Icon = "🗺️", Blurb = "Up the Missouri, over the Rockies and down the Columbia to the Pacific.", Src = "The expedition's journals" },
    ["railroad1869"] = new ThenLook { Icon = "🚂", Blurb = "Omaha to Promontory Summit to Sacramento, the year the golden spike went in." },
    ["inca1532"] = new ThenLook { Icon = "🌞", Blurb = "The four quarters of Tawantinsuyu and their provinces, the year Pizarro landed." },
    ["chanchan1450"] = new ThenLook { Icon = "🐟", Blurb = "The Chimú capital of mud-brick palaces, just before the Inca conquest." },
    ["machupicchu1500"] = new ThenLook { Icon = "☁️", Blurb = "Pachacuti's estate on the ridge.", Thin = "Its Inca name is uncertain: it may have been called Huayna Picchu." },
    ["cusco1532"] = new ThenLook { Icon = "🐆", Blurb = "Qorikancha's gold-lined walls, Saksaywaman and the great square.", Today = "Cusco" },
    ["potosi1600"] = new ThenLook { Icon = "🥈", Blurb = "The silver city under the Cerro Rico, then one of the largest cities in the world.", Today = "Bolivia" },
    ["qhapaqnan1532"] = new ThenLook { Icon = "🪢", Blurb = "Cusco to Quito along the Qhapaq Ñan, from one tambo to the next.", Today = "Inca Trail" },
    ["beagle1832"] = new ThenLook { Icon = "🐢", Blurb = "Darwin's voyage: Bahia, Tierra del Fuego and the Galápagos.", Src = "Darwin's journal" },
    ["voyaging1200"] = new ThenLook { Icon = "🌟", Blurb = "Canoes steered by stars and swells from Tonga and Samoa to Hawaiʻi, Rapa Nui and Aotearoa.", Thin = "Settlement dates are still argued over, so the deck's year is approximate." },
    ["rapanui1722"] = new ThenLook { Icon = "🗿", Blurb = "The island on the day Roggeveen arrived, with the moai still standing." },
    ["cook1769"] = new ThenLook { Icon = "🔭", Blurb = "Tahiti for the transit of Venus, then New Zealand and Australia's east coast.", Src = "Cook's and Banks's journals" },
    ["sydneycove1788"] = new ThenLook { Icon = "⚓", Blurb = "The First Fleet's camp, set down in Gadigal country.", Today = "Sydney" },
    ["honolulu1890"] = new ThenLook { Icon = "🌺", Blurb = "ʻIolani Palace in the last years of the Hawaiian Kingdom." },
  };
}
