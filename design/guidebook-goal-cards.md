# Guidebook goal cards

Design for idea 1 in [guidebook-games.md](guidebook-games.md): each player gets a secret goal, built on what the Guidebook knows about each place, and **a route only wins if it also meets its owner's goal**. This covers the rules, every card and the decks it works on, how cards are tuned and dealt, the screens for choosing and showing goals on desktop, half desktop and phone, and what the server needs.

Status: design only. Nothing here is built.

## In short

- **Optional, set by the host.** A game is played with or without goals. Continent decks first. City and country decks get their own card family later (see [City and country decks](#city-and-country-decks)). Trails and journeys never use goals.
- **Every player is dealt 3 secret goals and keeps 1.** They choose after seeing their starting hand, before their first draw.
- **To win, your route must be complete and meet your goal.** A complete route that misses the goal doesn't end the game. There are no points.
- **The goal is fixed.** Once chosen, it can't be changed for the rest of the game.
- **70 card templates in 8 families.** Each card has a knob (a count or a threshold), set per deck so that about 40% of random winning routes already meet it. North America gets 62 working cards, South America 50, Europe 58, Africa 61, Asia 63 and Oceania 59.
- **Every goal is checked by code** against the facts the Guidebook already shows, so the Guidebook becomes worth opening mid-game.

## How it plays

### Turning it on

In the waiting room the host sees a **Guidebook goals** switch under the deck name. It defaults to off. It is disabled, with the reason shown, on decks that have no goal cards (trails and journeys, and city and country decks until their family exists). Players who join see whether it is on. It is locked when the game starts.

### The deal

When the host starts, the server deals the routes as it does now, then deals **3 goals to each player**, secretly. [Dealing](#dealing) has the rules that keep the deal fair.

### Choosing

Each player **keeps 1 of their 3**. They choose while looking at their starting hand. Each card shows how much of it the hand already meets ("1 of 2 coffee exporters"), so the choice is about fit: which goal can this hand grow into?

- Everyone chooses at the same time. There is no waiting phase. A player's first **Draw** is disabled until they have chosen, so only the player whose turn it is can hold up the table.
- The choice is final. The two cards given up are discarded and play no further part.
- A bot chooses straight away (see [Bots](#bots)).
- The activity feed says "Ana packed her guidebook", never which card.

### Playing

Turns are unchanged, with one new option. The goal is judged on the player's **current ten tiles**, so it can be met and then lost again when a tile is swapped out. Each player sees their own goal's live progress. Opponents' goals stay hidden until the end, because hands are hidden too (`Me` carries only your own tiles).

### Winning

A player wins when their route is complete, as now (ten tiles, each bordering the next, starting and ending on a place), **and** their ten tiles meet their goal. The check runs where the win check runs now, after a swap.

A complete route that misses the goal is just a hand. Play goes on, and the player keeps swapping to bring the goal in without breaking the route. Their route panel says so: "Route complete: goal not met yet, 1 of 2 coffee exporters".

The winner is still whoever finishes first, so visas, achievements and the end screen keep their meaning. Goals are allowed in **Free play and the Grand Tour** alike.

### No changing goals

A goal can't be swapped or dropped once the game starts. If an opponent sits on the places you need, your way through is the discard piles: tiles recycle, so the game can't get permanently stuck, but it can drag. That's why the tuning never deals a card below 10% on a deck, and why game length has to be measured (see [Game length](#game-length)).

## Rules every card follows

1. **Places, not tiles.** Goals count distinct places. Two copies of Brazil are one place.
2. **Transport tiles never count** as places. Only the Transport family looks at them.
3. **"In a row" means linked.** A card that says *linked stops in a row* needs neighbouring stops in the route that border each other, with no transport tile between them. Every other card counts all ten tiles, in any order. Since a winning route is linked end to end anyway, this matters only for live progress.
4. **Totals add each place once** (Head Count, Trade Empire, Ground Covered).
5. **"In this deck" cards rank against the deck being played** (`deckRanks` in country-facts). That is why Heavyweights and Big Country work on almost every deck.
6. **The facts are a snapshot.** Cards are judged against the facts files the game shipped with, and they are regenerated when those files are. Places with no value for a fact never count toward a card that needs it.
7. **Climate** uses the country-average 1991–2020 normals in `atlas/decks.json` (`climate.t`, `climate.r`, `climate.z`). **Festivals** use each place's two biggest, as the Holidays map mode has them; a place not listed has Christmas and Easter. **Landscapes** are the atlas themes in `decks.json`.

## Tuning

Each card is a **template with a knob**: Coffee Run asks for *N* coffee exporters, Peak Bagger for a peak over *N* m. A build step (`tools/goals/tune.mjs`, alongside `tools/decks/simulate.mjs`) picks the knob for each deck:

1. Generate 20,000 random **winning** routes for the deck: walks of ten linked tiles that start and end on a place and respect copy counts.
2. For each knob value, measure the share of routes that already meet the card.
3. Keep the value whose rate is nearest **40%**, within **10% to 70%**.
4. If no value lands in range, the card is **not dealt on that deck**.

The rate is the share of winning routes a goal leaves open. At 40%, a player who ignored their goal would still be holding a qualifying route four times in ten. Players who aim for it do much better. Under 10% the goal would decide the game more than the play does, and above 70% it hardly matters.

The tool writes `GoalCards.Generated.cs` (the knob per card per deck, with its rate) and fails the build if a deck ends up with fewer than 30 cards. Rerun it whenever a deck or the facts change.

The numbers below come from a prototype of this tool run against the decks and facts in the repo on 2026-12-22.

### Game length

Requiring a goal makes games longer: even a 40% goal rules out more than half the routes that would have won. Measure that before shipping. Run the bot harness (`tools/bots`) with goals on and off on every continent, and compare turns per game. If games run more than about 30% longer, aim the tuning at 50% instead of 40%. Since a goal can't be changed, look at the longest games as well as the average: if the slowest tenth drags badly, raise the 10% floor.

## The cards

**How to read the tables.** Each deck column gives the tuned knob and the share of random winning routes that meet it. NA = North America, SA = South America, EU = Europe, AF = Africa, AS = Asia, OC = Oceania. *N* (and *M*, *A*, *B*) in the rule are the knob. "Look in" names the Guidebook section where the facts are, and the card shows it as a link.

A ✗ marks a deck the card is **not dealt on**:

| Mark | Meaning |
|---|---|
| ✗ none | Too few places in the deck qualify, at any knob setting. |
| ✗ free | Even the hardest setting is met by over 70% of random routes, so it would be no goal at all. |
| ✗ jump | All or nothing: one setting is met by nearly every route and the next by too few (for example, South America's biggest peak is in every route). |
| ✗ rare | Possible, but under 10% of routes, so it would decide the game by luck. |

### People

| Card | Rule | Look in | NA | SA | EU | AF | AS | OC |
|---|---|---|---|---|---|---|---|---|
| 🏙️ **Big Smoke** `big-capital` | A capital of *N* people or more | People → Biggest cities | 3M · 49% | 15M · 56% | 10M · 58% | 10M · 42% | 15M · 69% | 1M · 26% |
| 🌆 **Megacity** `megacity` | A place whose biggest city tops *N* | People → Biggest cities | 7M · 40% | ✗ jump | 12M · 41% | 12M · 57% | 30M · 56% | 2M · 50% |
| 👥 **Crowds** `crowds` | *N* places of at least *M* people each | People → Population | 2 places of 20M+ · 21% | 2 places of 50M+ · 35% | 3 places of 20M+ · 42% | 3 places of 50M+ · 36% | 3 places of 100M+ · 33% | 2 places of 20M+ · 20% |
| 🧮 **Head Count** `head-count` | Your places add up to *N* people | People → Population | 100M+ · 40% | 300M+ · 46% | 200M+ · 47% | 300M+ · 50% | 1500M+ · 62% | 20M+ · 50% |
| 🐘 **Heavyweights** `deck-giants` | *N* of this deck's *M* most populous places | People → Population rank | 2 of the top 5 · 35% | 3 of the top 5 · 61% | 2 of the top 5 · 41% | 2 of the top 5 · 32% | 2 of the top 5 · 36% | 2 of the top 5 · 45% |
| 🐜 **Pocket Nations** `tiny` | *N* places with under 1 million people | People → Population | 5 · 41% | 2 · 34% | 1 · 56% | 1 · 34% | 1 · 22% | 7 · 40% |
| 🚇 **Elbow to Elbow** `dense` | A place with over *N* people per km² | People → Density | 1000 · 22% | 100 · 21% | 400 · 35% | 200 · 60% | 1000 · 34% | 400 · 26% |
| 🌾 **Wide Open** `empty` | *N* places with under *M* people per km² | People → Density | 2 places under 50 · 30% | 2 places under 15 · 48% | 2 places under 50 · 31% | 2 places under 15 · 28% | 1 places under 15 · 41% | 3 places under 30 · 40% |
| 🌃 **City Lights** `urban` | 3 places over *N* urban | People → Urban share | 80% · 41% | 80% · 67% | 80% · 43% | 60% · 40% | 80% · 29% | 70% · 38% |
| 🐄 **Country Roads** `rural` | 2 places under *N* urban | People → Urban share | 50% · 36% | ✗ rare | 60% · 39% | 30% · 38% | 40% · 49% | 30% · 62% |
| 🎂 **Long Life** `long-life` | 3 places with life expectancy over *N* | People → Life expectancy | 78 · 48% | ✗ jump | 82 · 52% | 70 · 13% | 78 · 24% | 75 · 30% |
| 📈 **Growing Crowds** `pop-ladder` | *N* linked stops in a row, each more populous than the last | People → Population | 3 · 25% | 3 · 36% | 3 · 42% | 3 · 48% | 3 · 35% | 3 · 31% |

### Trade and money

| Card | Rule | Look in | NA | SA | EU | AF | AS | OC |
|---|---|---|---|---|---|---|---|---|
| ☕ **Coffee Run** `coffee` | *N* places that export coffee | Trade → Exports | 1 · 36% | 1 · 48% | ✗ none | 1 · 39% | ✗ rare | 1 · 17% |
| 🍫 **Sweet Tooth** `sweet` | *N* places exporting sugar, cocoa or bananas | Trade → Exports | 1 · 43% | 2 · 18% | ✗ none | 2 · 39% | ✗ none | 1 · 37% |
| 🛢️ **Oil Road** `oil` | *N* places exporting crude oil | Trade → Exports | 2 · 28% | 4 · 35% | 2 · 18% | 4 · 36% | 3 · 36% | 1 · 17% |
| 🔥 **Pipeline** `gas` | *N* places exporting natural gas | Trade → Exports | 2 · 23% | 1 · 63% | 2 · 24% | 2 · 43% | 3 · 36% | 2 · 37% |
| 🪙 **Gold Rush** `gold` | *N* places exporting gold | Trade → Exports | 2 · 16% | 3 · 58% | 1 · 47% | 6 · 49% | 3 · 39% | 2 · 43% |
| 💎 **Treasure Hunt** `gems` | *N* places exporting diamonds or gems | Trade → Exports | 1 · 36% | ✗ none | ✗ none | 2 · 37% | 2 · 25% | 1 · 36% |
| 🚗 **Motor Show** `cars` | *N* places exporting cars | Trade → Exports | 2 · 25% | ✗ none | 5 · 32% | 1 · 49% | 2 · 28% | 1 · 28% |
| ⛏️ **Heavy Metal** `ore` | *N* places exporting metal ore | Trade → Exports | 1 · 57% | 3 · 38% | 1 · 47% | 3 · 28% | 2 · 40% | 2 · 46% |
| 🔶 **Copper Belt** `copper` | *N* places exporting copper | Trade → Exports | 1 · 31% | 2 · 25% | 1 · 40% | 2 · 38% | 1 · 53% | 1 · 55% |
| 🐟 **Catch of the Day** `fish` | *N* places exporting fish or seafood | Trade → Exports | 2 · 47% | 2 · 31% | 1 · 26% | 2 · 23% | 1 · 20% | 5 · 41% |
| 💊 **Pharmacy** `medicine` | *N* places exporting medicines | Trade → Exports | 1 · 47% | ✗ none | 5 · 40% | ✗ rare | 1 · 36% | ✗ none |
| 💻 **Tech Trail** `chips` | *N* places exporting computers, phones or chips | Trade → Exports | 1 · 46% | ✗ none | 2 · 37% | ✗ rare | 3 · 40% | 2 · 30% |
| 🔗 **Supply Chain** `supply-chain` | *N*: a stop exports something the next linked stop imports | Trade → Exports and Imports | 2 links · 50% | 3 links · 45% | 5 links · 41% | 3 links · 43% | 4 links · 32% | 2 links · 46% |
| 🚢 **Trade Empire** `trade-empire` | Your places' exports add up to *N* | Trade → Exports | $250bn+ · 47% | $500bn+ · 69% | $4000bn+ · 32% | ✗ jump | $4000bn+ · 52% | $100bn+ · 50% |
| 💶 **Common Currency** `same-money` | *N* places that use the same money | Money → Currency | 3 · 37% | ✗ none | 5 · 33% | 3 · 36% | ✗ rare | 3 · 24% |
| 💱 **Money Changer** `many-money` | *N* different currencies | Money → Currency | 6 · 47% | 7 · 25% | 6 · 29% | 8 · 34% | 8 · 50% | 7 · 31% |
| ⚖️ **Riches and Rags** `rich-poor` | One place over *A* GDP a head and one under *B* | Money → GDP per person | over $20k and under $5k · 42% | over $20k and under $5k · 25% | ✗ none | ✗ none | over $20k and under $2k · 38% | over $60k and under $3k · 32% |
| 💰 **High Rollers** `rich` | *N* places over *M* GDP a head | Money → GDP per person | 2 places over $40k · 39% | ✗ rare | 2 places over $60k · 54% | ✗ none | 2 places over $20k · 34% | 2 places over $20k · 47% |

### Land

| Card | Rule | Look in | NA | SA | EU | AF | AS | OC |
|---|---|---|---|---|---|---|---|---|
| 🏔️ **Peak Bagger** `peak` | A highest point over *N* | Land → Highest point | 5,000 m · 47% | ✗ jump | 5,000 m · 41% | 5,000 m · 49% | 8,000 m · 65% | 4,000 m · 48% |
| ⛰️ **Three Summits** `summits` | 3 places topping *N* | Land → Highest point | 2,000 m · 44% | 6,000 m · 35% | 3,000 m · 11% | 3,000 m · 53% | 6,000 m · 32% | 2,000 m · 37% |
| 🛣️ **Flatlands** `flat` | 2 places whose highest point is under *N* | Land → Highest point | 200 m · 19% | 1,500 m · 40% | 1,000 m · 43% | 1,000 m · 36% | 1,500 m · 13% | 200 m · 53% |
| 🤿 **Below the Waves** `below-sea` | *N* places whose lowest point is below sea level | Land → Lowest point | 1 · 53% | 2 · 14% | 3 · 30% | 2 · 43% | 3 · 44% | 1 · 43% |
| 🗺️ **Giant** `giant` | A place over *N* | Land → Area | 2M km² · 37% | ✗ jump | 1M km² · 25% | 2M km² · 46% | 5M km² · 62% | 2M km² · 43% |
| 📏 **Big Country** `deck-biggest` | *N* of this deck's *M* largest places | Land → Area rank | 1 of the top 3 · 37% | 3 of the top 5 · 64% | 2 of the top 5 · 36% | 2 of the top 5 · 30% | 3 of the top 8 · 32% | the top place · 43% |
| 🔍 **Small Wonders** `pocket` | *N* places under *M* km² | Land → Area | 4 places under 1,000 · 41% | ✗ rare | 2 places under 30,000 · 41% | 2 places under 30,000 · 24% | 2 places under 30,000 · 26% | 5 places under 1,000 · 39% |
| 🧭 **Ground Covered** `ground-covered` | Your places cover *N* | Land → Area | 4M km²+ · 36% | 12M km²+ · 52% | 2M km²+ · 32% | 8M km²+ · 15% | 15M km²+ · 40% | 8M km²+ · 37% |
| 🧗 **Upward Bound** `climb` | *N* linked stops in a row, each with a higher top than the last | Land → Highest point | 3 · 20% | 3 · 35% | 3 · 35% | 3 · 46% | 3 · 41% | 3 · 33% |
| 🏝️ **Island Hopper** `islands` | *N* island places | Land → Landscapes | 6 · 46% | 1 · 21% | ✗ none | 1 · 27% | ✗ rare | 7 · 36% |
| 🐪 **Desert Crossing** `desert` | *N* desert places | Land → Landscapes | 1 · 25% | ✗ none | ✗ none | 3 · 40% | 3 · 38% | 1 · 43% |
| 🥾 **Into the Hills** `mountains` | *N* mountain places | Land → Landscapes | ✗ none | 3 · 26% | 2 · 44% | 1 · 37% | 2 · 28% | ✗ none |
| 🦜 **Into the Jungle** `jungle` | *N* rainforest places | Land → Landscapes | 2 · 33% | 4 · 48% | ✗ none | 2 · 39% | 2 · 33% | 2 · 35% |
| 🦒 **Safari** `savanna` | *N* savanna places | Land → Landscapes | 1 · 12% | 1 · 62% | ✗ none | 5 · 54% | 1 · 45% | 1 · 17% |
| 🐎 **Open Steppe** `steppe` | *N* steppe places | Land → Landscapes | ✗ none | 2 · 32% | 1 · 27% | 2 · 43% | 3 · 34% | 1 · 43% |
| ⚒️ **Mining Country** `mines` | *N* mining places | Land → Landscapes | 2 · 46% | 4 · 41% | 2 · 33% | 7 · 34% | 4 · 45% | 3 · 52% |
| 🖼️ **Every View** `landscapes` | *N* different landscapes | Land → Landscapes | 6 · 45% | 7 · 31% | 5 · 40% | 8 · 38% | 8 · 47% | 7 · 44% |

### Climate

| Card | Rule | Look in | NA | SA | EU | AF | AS | OC |
|---|---|---|---|---|---|---|---|---|
| 🥶 **Deep Freeze** `freeze` | Somewhere averaging below *N* in January | Climate → Monthly temperature | 5 °C · 38% | ✗ none | -5 °C · 34% | ✗ none | -10 °C · 49% | ✗ none |
| 🥵 **Scorcher** `scorcher` | Somewhere averaging *N* in its hottest month | Climate → Monthly temperature | ✗ jump | 28 °C · 29% | 25 °C · 23% | 34 °C · 26% | 32 °C · 37% | ✗ jump |
| 🧳 **Pack for Both** `hot-cold` | One place under *A* and one over *B* in the same month | Climate → Monthly temperature | under 10 °C and over 25 °C · 38% | under 10 °C and over 25 °C · 57% | ✗ rare | under 10 °C and over 25 °C · 15% | under 0 °C and over 25 °C · 44% | under 10 °C and over 25 °C · 21% |
| ☀️ **Chasing the Sun** `warming` | *N* linked stops in a row, each warmer in January than the last | Climate → Monthly temperature | 3 · 22% | 3 · 38% | 3 · 43% | 3 · 48% | 3 · 45% | 3 · 30% |
| 🌧️ **Monsoon** `monsoon` | A place with a month over *N* of rain | Climate → Monthly rain | 400 mm · 18% | 300 mm · 52% | 150 mm · 35% | 300 mm · 48% | 400 mm · 30% | ✗ jump |
| 🏜️ **Bone Dry** `dry` | A place with under *N* of rain a year | Climate → Monthly rain | 500 mm · 17% | ✗ none | 500 mm · 48% | 150 mm · 44% | 150 mm · 37% | 500 mm · 43% |
| ☔ **Bring an Umbrella** `wet-year` | 2 places with over *N* of rain a year | Climate → Monthly rain | 2,000 mm · 59% | 2,000 mm · 56% | 1,000 mm · 56% | 1,500 mm · 42% | 2,000 mm · 34% | ✗ free |
| 🌡️ **Climate Tour** `zones` | *N* different climate zones | Climate → Zone | 3 · 54% | 3 · 57% | 4 · 21% | 4 · 47% | 5 · 38% | 3 · 27% |
| 🌤️ **Same Skies** `same-zone` | *N* linked stops in a row in the same climate zone | Climate → Zone | 3 · 40% | 4 · 40% | 4 · 29% | 3 · 44% | 3 · 39% | 4 · 46% |
| 🌍 **Both Summers** `hemispheres` | A place warmest in July and one warmest in January | Climate → Monthly temperature | ✗ none | ✗ none | ✗ none | 45% | ✗ none | ✗ none |
| 🌱 **Spring All Year** `mild` | A place that stays between 15 and 25 °C every month | Climate → Monthly temperature | ✗ none | ✗ free | ✗ none | 63% | ✗ none | ✗ none |

### Holidays

| Card | Rule | Look in | NA | SA | EU | AF | AS | OC |
|---|---|---|---|---|---|---|---|---|
| 🎉 **Shared Feast** `same-festival` | *N* places that share a big festival | Holidays → Festivals | 8 · 24% | 7 · 25% | 7 · 49% | 7 · 36% | 4 · 51% | 8 · 31% |
| 🎆 **Festival Hopper** `festivals` | *N* different big festivals | Holidays → Festivals | 3 · 57% | 4 · 42% | 6 · 35% | 5 · 27% | 7 · 65% | 4 · 26% |
| 🎈 **Party Month** `nat-month` | *N* places whose national days fall in the same month | Holidays → National day | 3 · 43% | 3 · 15% | 3 · 28% | 3 · 33% | 3 · 25% | 3 · 47% |
| 📅 **All Year Round** `nat-year` | National days in *N* different months | Holidays → National day | 5 · 46% | 5 · 30% | 6 · 50% | 7 · 26% | 6 · 55% | 6 · 30% |

### History

| Card | Rule | Look in | NA | SA | EU | AF | AS | OC |
|---|---|---|---|---|---|---|---|---|
| 🚩 **New Flags** `young` | *N* places independent since 1990 | History → Independence | ✗ none | ✗ none | 3 · 41% | 1 · 39% | 2 · 42% | 1 · 25% |
| 🏰 **Old Realms** `old` | *N* places founded or independent before 1500 | History → Independence | ✗ none | ✗ none | 1 · 42% | ✗ none | 1 · 22% | ✗ none |
| 🏞️ **Named for Water** `named-water` | *N* places named after a river or lake | History → Name | 1 · 26% | 3 · 44% | 2 · 21% | 3 · 32% | 1 · 49% | ✗ none |

### Language and time

| Card | Rule | Look in | NA | SA | EU | AF | AS | OC |
|---|---|---|---|---|---|---|---|---|
| 🗣️ **Common Tongue** `same-tongue` | *N* places sharing a main language | People → Languages | 5 · 25% | 5 · 28% | 3 · 49% | 5 · 44% | 3 · 31% | 5 · 55% |
| 🌐 **Polyglot** `tongues` | *N* different main languages | People → Languages | 4 · 36% | 6 · 35% | 10 · 43% | 10 · 45% | 9 · 36% | 9 · 40% |
| 🕓 **Jet Lag** `time-span` | Capitals *N* apart | People → Time zone | 2 hours · 49% | 2 hours · 69% | 2 hours · 44% | 2 hours · 53% | 4 hours · 52% | 6 hours · 56% |

### Transport

| Card | Rule | Look in | NA | SA | EU | AF | AS | OC |
|---|---|---|---|---|---|---|---|---|
| ⚓ **Seafarer** `seas` | *N* different seas or oceans in your route | Transport tiles | 2 · 61% | 2 · 18% | 2 · 21% | ✗ jump | 2 · 47% | 2 · 23% |
| 🚙 **Overland** `overland` | A finished route with no transport tiles | Transport tiles | ✗ rare | ✗ rare | ✗ rare | ✗ rare | ✗ rare | ✗ rare |

### Cards to cut or fix before building

- **Overland** (`overland`) is dealt nowhere: a winning route with no transport tiles is under 6% everywhere. Keep it in the catalogue for a possible hard variant later.
- **Spring All Year** (`mild`) works only in Africa. It is free in South America and impossible elsewhere.
- **Both Summers** (`hemispheres`) works only in Africa, the one deck with places that have clear summers on both sides of the equator (places near the equator have no warmest season to speak of).
- **Wine Country** (a vineyard landscape) was dropped: no place has the vineyard theme.
- **Fragile data.** These read free text and need a clean field added to the facts build (`tools/atlas-map/build-data.mjs`) before they ship:
  - New Flags and Old Realms parse the first year out of the Factbook's independence text. They need an `independenceYear`, and an `ancient` flag for places whose "independence" is a founding date (Andorra's is 1278).
  - Named for Water searches the name-origin text for "river" or "lake". It needs a hand-set `namedFor` value (river, lake, person, people, feature).
  - Common Tongue and Polyglot take the first word of each language with a share of at least 20% or an "official" note. They need a `mainLanguages` list.

## Dealing

Dealt per game from the cards that work on the deck:

1. **Each player's three** come from three **different families**, so the choice is between kinds of route, not three versions of one.
2. **No two players are offered the same card.** With 4 players that is 12 cards, well under the 50 that South America, the smallest set, has.
3. **No near-duplicates in one offer.** Cards that measure the same fact (Big Smoke and Megacity, Peak Bagger and Three Summits, Crowds and Head Count, Giant and Ground Covered) share a `fact` key, and an offer holds at most one card per key.
4. **At least one card in each offer has a rate of 30% or more**, so every player has a comfortable option.
5. The deal is random and seeded like the deck order, so a replay reproduces it.

## City and country decks

Continent tiles are countries, which have rich facts. City and country decks (both are destination decks) have places: Notre-Dame, the Louvre, Berthillon. A place has a name, an emoji icon, a blurb, coordinates, whether it is a full or half day, and whether it fits only a morning or an afternoon. That is enough for a separate family, **Itinerary cards**, which suits a trip far better than population or GDP would. The rule is the same: the trip only wins if it meets the goal.

### What makes it work

- **A category on every place.** The icons already sort places well: of 212 destination decks, 92% have 3 or more nature places, 75% have 3 or more history places, 74% food and drink, 63% museums and art. About 19% of icons fit no category (🚌, ✈️, 🌉 used for very different things), and some fit two (🏛️ is a museum in Paris and a ruin in Rome). So add a `kind` field to every place in the deck sources (`tools/decks/*.mjs`), seeded from an emoji table and corrected by hand. It is a one-off pass of about 15 places a deck.
- **Coordinates** exist for 93% of places (`destination-facts/*.json` → `at`). A place without coordinates never counts toward a distance card.
- **Tuning** works as on continents, using the destination simulator that already exists (`tools/decks/simulate.mjs`).

### Itinerary cards

| Card | Rule | Needs | Fit across decks |
|---|---|---|---|
| 🖼️ **Culture Vulture** | *N* museums or galleries | `kind` = museum | 63% of decks have 3+ |
| 🛕 **Pilgrim** | *N* sacred sites | `kind` = sacred | 59% |
| 🏰 **History Buff** | *N* castles, palaces, ruins or monuments | `kind` = history | 75% |
| 🍜 **Foodie** | *N* food or drink stops | `kind` = food | 74% |
| 🧺 **Market Day** | *N* markets or shopping streets | `kind` = market | 24%: big cities only |
| 🌳 **Green Escape** | *N* parks or gardens | `kind` = park | 47% |
| 🦁 **Into the Wild** | *N* nature or wildlife places | `kind` = nature | 92% |
| 🏖️ **Beach Day** | *N* beaches or islands | `kind` = beach | 45% |
| 🗼 **Skyline** | *N* viewpoints or landmarks | `kind` = view | 38% |
| 🎭 **Night Out** | *N* shows, music or nightlife | `kind` = show | 25% |
| 🚲 **Get Active** | *N* hikes, rides, paddles or climbs | `kind` = active | 37% |
| 🏘️ **Local Life** | *N* neighbourhoods | `kind` = neighbourhood | 44% |
| 🎨 **A Bit of Everything** | Stops of *N* different kinds | `kind` | All decks |
| 🌗 **Theme Day** | A split day whose morning and afternoon are the same kind | `kind`, slots | All decks |
| 🌅 **Sunset Slot** | A view or beach in an afternoon slot | `kind`, slots | Decks with Skyline or Beach Day |
| 🐓 **Early Bird** / 🦉 **Night Owl** | A morning-only / afternoon-only place | `AmOnlyCodes` / `PmOnlyCodes` | Decks that have such places |
| 💎 **Hidden Gems** | *N* places with only one tile in the deck | copy counts | All decks |
| ⭐ **Must-Sees** | *N* of the deck's most-copied places | copy counts | All decks |
| 🧭 **Four Corners** | *N* of the deck's northernmost, southernmost, easternmost and westernmost places | `at` | All decks |
| 🚗 **Day Tripper** | A full day over *N* km from the deck's centre | `at`, full days | Decks with outlying places (most country decks, few city decks) |
| 📍 **Stay Central** | Every stop within *N* km of the centre | `at` | City decks |
| 👟 **Short Hops** | *N* linked stops in a row, each under 1 km from the last | `at` | City decks |
| 🗺️ **Grand Sweep** | Stops spread over *N* km end to end | `at` | All decks |
| 🚇 **Ride Everything** | *N* different transport tiles | `$` tiles | The 207 decks with 2+ |

Which decks a card misses comes from the tuning tool, as on continents. For example, Iceland has 40 nature places and almost nothing else, so it would get Into the Wild at a high setting but no Culture Vulture, Night Out or Market Day. Paris would get History Buff and Culture Vulture but not Into the Wild or Beach Day. Tokyo has 19 places whose icons fit no category, which is why the `kind` pass has to come first.

Destination games deal routes by seeding, so goals are dealt and chosen once seeding ends, when the player can see their trip.

### Trails and journeys: no goals

A trail's slots, stages and order already decide most of the route, so a goal would be met or missed by luck, not by choice. Journeys are closer: their legs are cities, and the Itinerary family could reach them later. They are out of scope here.

## Screens

The interactive mockup is [guidebook-goals-mockup.html](guidebook-goals-mockup.html). It plays one Europe game through all five moments (packing, a turn, route complete without the goal, the winning draw, game over) on desktop, half desktop and phone, using the real deck, facts and tuned settings. The sketches below give the layout per screen size. Their cards are illustrative and don't match Europe's tuned settings.

### The goal card

Every screen uses the same card in three sizes. Its look borrows from a guidebook page: a coloured family band, a title, the rule and progress.

```
 Full (choosing, details)              Compact (side panel)             Chip (tight spaces)
┌──────────────────────────────┐      ┌───────────────────────────┐      ┌──────────┐
│▌TRADE                        │      │☕ Coffee Run          ●○   │      │☕ ●○      │
│                              │      │  2 places export coffee   │      └──────────┘
│  ☕  Coffee Run               │      └───────────────────────────┘
│                              │
│  2 places that export coffee │       met: band and pips go solid, ✓ before the title
│                              │       lost again: pips empty, with a short shake
│  ●○  1 of 2 · Colombia       │
│                              │
│  📖 Look in: Trade › Exports │
└──────────────────────────────┘
```

- **Family colours:** People coral, Trade amber, Land green, Climate blue, Holidays pink, History brown, Language violet, Transport teal, Itinerary indigo. Each family also has an icon, so colour is never the only cue.
- **Progress** is pips for counts ("●●○"), a bar for totals (Head Count: "212M of 300M"), and a ✓ or ✗ for single conditions. Text always repeats it for screen readers: "1 of 2 met".
- **Counting places** are named under the progress line ("Colombia, Brazil") and highlighted in the route and on the map when the card is hovered or tapped.
- **Look in** opens the Guidebook on the most useful place for that card, otherwise on the section.
- **Difficulty** shows only in the picker, as one to three dots from the tuned rate (over 45%, 25–45%, under 25%), so nobody picks a hard card by accident.

### Choosing your goal

Shown at the start, over the game, until the player has chosen. The player's starting route stays visible, because the choice depends on it.

**Desktop (1200 px and wider).** A glass tray floats over the map, centred above the route dock. The players and the piles stay where they are but are dimmed.

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ Geo.Games · Europe                                              Your turn · Pack first   │
│                                                                                          │
│        ┌────────────────────────────────────────────────────────────────────────┐        │
│        │  Pack your guidebook                                                   │        │
│        │  Keep 1 goal. Your route only wins if it meets it. It's secret.        │        │
│        │                                                                        │        │
│        │  ┌───────────────────┐  ┌───────────────────┐  ┌───────────────────┐  │        │
│        │  │▌PEOPLE        ●○○ │  │▌TRADE         ●●○ │  │▌LAND          ●●● │  │        │
│        │  │ 🌃 City Lights     │  │ 🚗 Motor Show      │  │ 🔍 Small Wonders   │  │        │
│        │  │ 3 places over 80% │  │ 5 places exporting│  │ 3 places under    │  │        │
│        │  │ urban             │  │ cars              │  │ 30,000 km²        │  │        │
│        │  │ ●●○ 2 of 3        │  │ ●●○○○ 2 of 5      │  │ ○○○ 0 of 3        │  │        │
│        │  │ (•) Keep          │  │ ( ) Keep          │  │ ( ) Keep          │  │        │
│        │  └───────────────────┘  └───────────────────┘  └───────────────────┘  │        │
│        │                                                                        │        │
│        │  Your choice is final for this game.                [Keep City Lights] │        │
│        └────────────────────────────────────────────────────────────────────────┘        │
│                                                                                          │
│   ┌──────────────────────────────────────────────────────────────────────────────────┐   │
│   │ [FRA]—[DEU]—[POL]—[ $BS ]—[FIN]  [ITA]  [GRC]—[BGR]  [ESP]  [RUS]  ← your route    │   │
│   └──────────────────────────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────────────────────────┘
```

- The three cards are a radio group. Clicking one selects it, and the button names it.
- Hovering a card lights up the route tiles that count toward it.
- After sending, the tray shrinks to a toast, "Packed. Waiting for Ben and Chloe", which goes away on its own. Nobody waits on it, because only the player whose turn it is is blocked from drawing.

**Half desktop (600–1199 px).** The same tray, full width less the margins, over the map and under the top bar. The cards shrink to 3 across at 180 px and lose the "Look in" line. Under about 760 px they become a 3-card horizontal scroller.

```
┌───────────────────────────────────────────────────────────┐
│ Geo.Games · Your turn · Pack first   [▤][map][📖]  ●●●○   │
├───────────────────────────────────────────────────────────┤
│ Pack your guidebook · keep 1 · your route must meet it    │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│ │▌PEOPLE   ●○○ │ │▌TRADE    ●●○ │ │▌LAND     ●●● │        │
│ │🌃 City Lights│ │🚗 Motor Show │ │🔍 Small      │        │
│ │3 over 80%    │ │5 exporting   │ │  Wonders     │        │
│ │urban         │ │cars          │ │3 under 30k km²│       │
│ │●●○      (•)  │ │●●○○○    ( )  │ │○○○      ( )  │        │
│ └──────────────┘ └──────────────┘ └──────────────┘        │
│                                  [Keep City Lights]       │
├───────────────────────────────────────────────────────────┤
│ [FRA][DEU][POL][$BS][FIN][ITA][GRC][BGR][ESP][RUS]        │
└───────────────────────────────────────────────────────────┘
```

**Phone (under 600 px).** A full-height sheet slides up over the map, with the three cards stacked as full-width compact cards with radio buttons. The route strip stays visible at the bottom of the sheet, and tapping a card highlights its counting tiles there. The button sits where the action bar would.

```
┌───────────────────────────┐
│ Pack your guidebook       │
│ Keep 1. Your route only   │
│ wins if it meets it.      │
│ ┌───────────────────────┐ │
│ │◉ 🌃 City Lights   ●○○ │ │
│ │  3 places >80% urban  │ │
│ │  ●●○ 2 of 3           │ │
│ ├───────────────────────┤ │
│ │○ 🚗 Motor Show    ●●○ │ │
│ │  5 places export cars │ │
│ │  ●●○○○ 2 of 5         │ │
│ ├───────────────────────┤ │
│ │○ 🔍 Small Wonders ●●● │ │
│ │  3 under 30,000 km²   │ │
│ │  ○○○ 0 of 3           │ │
│ └───────────────────────┘ │
│ FRA DEU POL ≈ FIN ITA ... │
│ ┌───────────────────────┐ │
│ │   Keep City Lights    │ │
│ └───────────────────────┘ │
└───────────────────────────┘
```

Tapping a card's title opens its full card in a small sheet over this one, with "Look in". The picker can be closed to look at the map, and a "Pack your guidebook" pill in the top bar reopens it.

### Your goal during the game

Shown everywhere: **your goal with live progress**, and whether **your route is complete**. Together they answer "how close am I to winning?" Hovering or tapping the goal highlights its counting tiles in the route and on the map, using the same mechanism as `useHoverIso`.

**Desktop.** A new **Goal** glass panel in the right stack, between the piles and the activity feed.

```
                                                     ┌─────────────────────────────┐
                                                     │  [pile][pile][pile]         │
                                                     │  In hand: [ITA]  Swap into  │
                                                     │  stop 6 — 🌃 +1 City Lights │  ← hand hint names
                                                     ├─────────────────────────────┤     the goal effect
                                                     │ YOUR GOAL                   │
                                                     │ 🌃 City Lights        ●●○   │
                                                     │ 3 places over 80% urban     │
                                                     │ Netherlands, Belgium        │
                                                     │ ─────────────────────────── │
                                                     │ Route  7 of 9 links  ·  Goal 2 of 3 │
                                                     │ 📖 Look in the Guidebook    │
                                                     ├─────────────────────────────┤
                                                     │ ACTIVITY                    │
                                                     └─────────────────────────────┘
```

- **Readiness line:** "Route 7 of 9 links · Goal 2 of 3". When the route is complete but the goal isn't, the line turns amber: "Route complete, goal not met". When both are met the game is already won.
- **Hand hint:** when the tile in hand would move the goal forward, or lose it if swapped in, the hint says so: "🌃 +1 City Lights" or "⚠ loses City Lights". If a swap would complete the route but not the goal, it says "Completes your route, but not your goal". It is computed on the server, like `OpenSlots`.
- **Route dock:** a tile that counts toward the goal gets a small family-coloured dot in its corner.
- **Player cards** (left) gain "🎯 secret goal".

**Half desktop.** The goal becomes a **single chip** under the piles panel, with its progress and a route-complete tick. Tapping it opens the compact card in a popover. With the route in the left column, the chip moves to the top of the column.

```
┌───────────────────────────────────────────────────────────┐
│ Geo.Games · Ben's turn       [▤][map][📖]  ●●●○           │
├───────────────────────────────────────────────────────────┤
│                                   ┌─────────────────────┐ │
│                                   │[pile][pile][pile] │▢│ │
│              (map)                ├─────────────────────┤ │
│                                   │ 🌃 City Lights ●●○  │ │
│                                   │ route 7/9 links     │ │
│                                   └─────────────────────┘ │
├───────────────────────────────────────────────────────────┤
│ [FRA][DEU•][POL][$BS][FIN][ITA][NLD•][BEL•][ESP][RUS]     │ ← • goal dots
└───────────────────────────────────────────────────────────┘
```

**Phone.** The goal gets its own tab in the bottom sheet, beside Route and Activity. When the sheet is closed, the peek line on any tab ends with the goal chip ("🌃 ●●○"), so it's always on screen. The action bar carries the same hand hint as desktop.

```
 Sheet closed                         Sheet open, Goal tab
┌───────────────────────────┐        ┌───────────────────────────┐
│ ○○○○  [map] 📖     Ben's  │        │ Route  Activity  [Goal]   │
│                           │        │ 🌃 City Lights      ●●○   │
│          (map)            │        │ 3 places over 80% urban   │
│                           │        │ Netherlands, Belgium      │
│                           │        │ ───────────────────────── │
├───────────────────────────┤        │ Route 7 of 9 links        │
│ Route Activity Goal  ⌃    │        │ Goal  2 of 3              │
│ FRA DEU ≈ … ESP │ 🌃 ●●○  │        │ ───────────────────────── │
├───────────────────────────┤        │ 📖 Look in the Guidebook  │
│ [ Draw ]   [ From pile ]  │        │                           │
└───────────────────────────┘        └───────────────────────────┘
```

### In the Guidebook

When a player opens a place's Guidebook pane during a game with goals, a line under the place name says whether the place would help their goal: "Helps your goal: 🌃 City Lights". This connects the cards to the reading, which is the point of the feature.

### End of game

The final board (`GameOver`) shows the winner's route and goal, with the places that met it highlighted ("Chloe's route met 🛢️ Oil Road: Norway, Russia, Kazakhstan"). Below it, the other players' goals are revealed with their progress, so everyone sees what they were up against:

```
┌──────────────────────────────────────────────────────────────┐
│  Chloe wins!                                                 │
│  Her route met 🛢️ Oil Road: Norway, Russia, Kazakhstan        │
│                                                              │
│  Everyone's goals                                            │
│  Chloe      🛢️ Oil Road           ●●● met                     │
│  You        🌃 City Lights        ●●○ 2 of 3 · route complete │
│  Ben        🏔️ Peak Bagger        ✓ met · route 8 of 9        │
│  Dev (bot)  🐟 Catch of the Day   ●○ 1 of 2                   │
│                                                     [Close]  │
└──────────────────────────────────────────────────────────────┘
```

On a phone this is a full sheet, and tapping a row shows that player's route with the counting tiles highlighted.

### Accessibility and motion

- The picker is a radio group labelled "Keep 1 goal".
- Progress always has a text form. A goal met or lost during play is announced politely ("City Lights met"), as is "Route complete, goal not met".
- The shake on a lost goal and the stamp on a met goal respect `prefers-reduced-motion`.
- Family colours are paired with icons and text, and every colour pair meets 4.5:1 contrast on the glass panels.

## Server and contract

The rules live in the engine, like every other rule, so bots, replays and the win check agree. The client only displays.

- **Facts in the engine.** A generator (`tools/goals/export-cs.mjs`) writes `GoalFacts.Generated.cs`: one compact record per place per continent deck, holding only the fields the cards read (population, capital and biggest city, density, urban share, life expectancy, GDP per head, exports, export and import goods, currencies, highest and lowest point, area, deck ranks, landscapes, monthly climate and zone, festivals, national-day month, independence year, name origin, main languages, capital UTC offset). That is about 300 places, so it stays small.
- **Cards.** `GoalCard` records (id, family, fact key, test, knob) in `GeographyGame.Games/Goals/`, with the per-deck knobs from `GoalCards.Generated.cs`.
- **Winning.** `IsWinningHand` becomes "the route wins, and, with goals on, the player's goal is met". `WouldComplete` and the hand hint follow it, and a new `RouteCompleteGoalUnmet` state drives the amber line.
- **Events.**
  - `StartGame` gains the dealt goals, chosen by `GameManager` from its random source, as the deck order is now. They are stored in the event, so replays never re-randomize.
  - A new `ChooseGoal` event carries the kept card id. It is valid once per player, before their first draw. `DrawTile` is refused until it has happened.
  - A game-level `Goals` setting on create, or a `SetGoals` lobby event so the host can change it before the start.
- **State sent to the client.**
  - `Me` gains `Goal`: the kept card with id, title, rule text with the knob filled in, family, `Met`, `Have` and `Need` (or a total and a target), and `Counting` (the ISO codes that count). It also gains `GoalHint` for the tile in hand. Before choosing, `Offer` holds all three.
  - The game gains `GoalsOn`.
  - Once the game is finished, each player's goal and progress are sent, for the end screen.
  - Opponents' goals are never sent before the end. `GameActivity.ForViewer` hides which card was chosen.
- **Achievements.** Natural follow-ons: "Win with a goal from every family", "Win with a goal you didn't hold a single place for at the start".

### Bots

- **Choosing:** keep the card whose qualifying routes best overlap the winning routes the starting hand can become. `SwapPlan` already lists those, so this is a count.
- **Playing:** `SwapPlan` scores a hand by every winning route it could become. With goals on, it skips the routes that miss the goal. No new weighting is needed.
- **Game length:** see [Game length](#game-length).

## Decisions for you

1. **Tuning target:** start at 40% of random winning routes (recommended), then adjust after the bot game-length runs?
2. **City and country decks:** build the Itinerary family after continents ship (recommended)? It first needs the `kind` pass over every destination deck.

## Build order

1. Facts generator and goal cards in the engine, with tests for every card on fixed routes (`GoalTests.cs`).
2. Tuning tool and `GoalCards.Generated.cs`, and the dealing rules.
3. Events, state and the goal-aware win check on the server; bots that choose and follow goals.
4. Bot runs for game length; adjust the tuning target.
5. The goal card component, the picker and the in-game panels in all three layouts.
6. End-of-game reveal, Guidebook hint, hand hints and route dots.
7. Later: the facts fields to clean up, then the Itinerary family for city and country decks.
