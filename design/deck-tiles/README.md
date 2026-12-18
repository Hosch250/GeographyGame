# Planned deck tiles

Tile lists for every planned deck in `grand-tour-mockup.html`: one file per deck. These are choices only. No copies, links, templates or balancing yet.

## Format

Each tile is one line: `CODE` Name · length.

- **½**: a half day. **1**: a full day.
- **AM** or **PM** after the length: the tile fits only that half of a day.
- Codes starting with `$` are transport tiles. They can't start or end a route.
- Tiles are grouped by area, which is where links will come from later.
- Every deck has at least 40 distinct tiles and usually no more than 70 (a soft limit), including a few transport tiles.

### Trails

Trails use the fill-as-you-go format from `trail-mockup.html`.

- Tiles are grouped by **stage**, and a route can only go forward through the stages.
- In place of a length, each tile has a kind:
  - **start**: a trailhead. Only a trailhead can fill the first slot.
  - **walk**: a stretch of trail, a pass, a viewpoint or a side trip.
  - **camp**: a camp, hut, lodge or town where a day ends.
  - **finish**: the end of the trail.
- A group headed **Any stage** fits anywhere along the route, such as a zero day in town.
- Codes starting with `~` are **weather** tiles. A weather tile is played as soon as it's drawn and locks one day for everyone. Each one names the day or the stretch it hits.
- Transport tiles on a trail are things like a porter, a mule or a shuttle to the trailhead. They fill a walk slot.

### Journeys

Journeys are grouped by **leg** in place of stage.

- Tiles use ½ and 1 like city decks.
- Each leg has gateway tiles, marked **✈️ gateway**, **🚉 gateway** or **⚓ gateway**. These are the airports, stations and ports where one leg hands over to the next.
- **Travel days** are full-day `$` tiles. Each one names the two gateways it joins, such as `IST → SKD`.
- Journeys have weather tiles too.

## Order

Most-visited destinations first. Then the countries and less-visited places. Trails and journeys come last: they need the fill-as-you-go mode and weather tiles, and they unlock only from other unfinished decks.

Checked = written.

### 1. Hottest cities
- [x] paris · [x] london · [x] dubai · [x] bangkok · [x] newyork · [x] singapore · [x] barcelona · [x] amsterdam
- [x] kyoto · [x] hongkong · [x] seoul · [x] venice · [x] florence · [x] lisbon · [x] prague · [x] athens
- [x] marrakech · [x] rio · [x] cancun · [x] honolulu · [x] sanfrancisco · [x] vienna · [x] budapest · [x] madrid
- [x] dublin · [x] edinburgh · [x] munich · [x] shanghai · [x] beijing · [x] delhi · [x] agra · [x] jaipur
- [x] hanoi · [x] hoian · [x] hochiminh · [x] siemreap · [x] chiangmai · [x] kualalumpur · [x] taipei · [x] queenstown
- [x] nice · [x] copenhagen · [x] stockholm · [x] dubrovnik · [x] seville · [x] buenosaires · [x] havana · [x] vancouver
- [x] toronto · [x] chicago · [x] washingtondc · [x] neworleans · [x] melbourne · [x] auckland · [x] abudhabi · [x] varanasi
- [x] zanzibar · [x] cartagena · [x] chamonix · [x] banff · [x] hiroshima · [x] xian · [x] luxor · [x] fes

### 2. Big countries
- [x] france · [x] italy · [x] usa · [x] japan · [x] thailand · [x] uk · [x] greece · [x] mexico
- [x] germany · [x] portugal · [x] china · [x] australia · [x] egypt · [x] southafrica · [x] canada · [x] uae
- [x] netherlands · [x] croatia · [x] switzerland · [x] austria · [x] ireland · [x] southkorea · [x] brazil · [x] argentina
- [x] costarica · [x] cuba · [x] jordan · [x] kenya · [x] tanzania · [x] norway · [x] czechia · [x] hungary

### 3. Second cities and the rest of the map
- [x] santiago · [x] lima · [x] quito · [x] medellin · [x] mendoza · [x] ushuaia · [x] patagonia · [x] lapaz
- [x] saopaulo · [x] salvador · [x] manaus · [x] montevideo · [x] oaxaca · [x] panamacity · [x] montreal · [x] anchorage
- [x] krakow · [x] moscow · [x] stpetersburg · [x] oslo · [x] tunis · [x] dakar · [x] lagos · [x] accra
- [x] addisababa · [x] kigali · [x] windhoek · [x] victoriafalls · [x] johannesburg · [x] mombasa · [x] kathmandu · [x] mumbai
- [x] kochi · [x] chengdu · [x] busan · [x] manila · [x] jakarta · [x] yogyakarta · [x] samarkand · [x] almaty
- [x] tbilisi · [x] ulaanbaatar · [x] irkutsk · [x] vladivostok · [x] perth · [x] cairns · [x] brisbane · [x] darwin
- [x] alicesprings · [x] wellington
- [x] chile · [x] colombia · [x] ecuador · [x] bolivia · [x] uruguay · [x] guatemala · [x] panama
- [x] jamaica · [x] bahamas · [x] ethiopia · [x] ghana · [x] madagascar · [x] tunisia · [x] senegal
- [x] nigeria · [x] namibia · [x] botswana · [x] zimbabwe · [x] rwanda · [x] uganda · [x] mauritius · [x] cameroon
- [x] russia · [x] poland · [x] sweden · [x] denmark · [x] finland · [x] nepal · [x] southindia · [x] srilanka
- [x] mongolia · [x] kazakhstan · [x] uzbekistan · [x] philippines · [x] malaysia · [x] cambodia · [x] taiwan · [x] georgia
- [x] oman · [x] maldives · [x] fiji · [x] papuanewguinea · [x] samoa · [x] vanuatu · [x] tonga

### 4. Trails (fill-as-you-go, weather)
- [x] incatrail · [x] wtrek · [x] appalachian · [x] pct · [x] cdt · [x] rimtorim · [x] camino
- [x] tmb · [x] laugavegur · [x] kilimanjaro · [x] everest · [x] kumanokodo · [x] milford · [x] overland

### 5. Journeys (fill-as-you-go, weather, several parent decks)
- [x] silkroad · [x] transsiberian · [x] orientexpress · [x] grandtoureu · [x] capetocairo · [x] spiceroute · [x] andes
- [x] panamerican · [x] route66 · [x] westernparks · [x] reunification · [x] goldentriangle · [x] eastcoast · [x] pacifichop
