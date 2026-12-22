// Alexandria in 200 BC, the Ptolemies' capital: the Pharos on its island at the end of the Heptastadion causeway, the
// two harbours, the palace quarter on Cape Lochias with the Museum and Library, the Canopic Way across the grid, and the
// Serapeum on its hill in the Egyptian quarter.
export default {
  sources: 'the Pharos site, the Serapeum and Kom el-Dikka (OpenStreetMap); the grid and the shore after Mahmoud el-Falaki (1866) and Goddio\'s harbour surveys (reconstruction)',
  water: [
    // the sea over today's isthmus: the Heptastadion was a causeway with open water on both sides
    '31.1985,29.8790 31.2035,29.8755 31.2075,29.8800 31.2095,29.8880 31.2070,29.8950 31.2040,29.8975 31.1995,29.8985',
  ],
  land: [
    // the palace quarter's shore, and the Antirhodos island, sunk since
    '31.2075,29.9030 31.2125,29.9045 31.2130,29.9080 31.2100,29.9140 31.2070,29.9120',
    '31.2045,29.9010 31.2055,29.9035 31.2038,29.9045 31.2030,29.9020',
  ],
  built: ['31.1990,29.8700 31.2000,29.8990 31.2070,29.9120 31.2110,29.9300 31.1950,29.9350 31.1850,29.9100 31.1830,29.8850 31.1930,29.8700'],
  green: [
    // the palace gardens and the Museum's grove
    '31.2100,29.9060 31.2100,29.9150 31.2060,29.9140 31.2060,29.9070',
  ],
  squares: [
    // the agora on the Canopic Way, the Serapeum's precinct
    '31.19800,29.90150 31.19800,29.90450 31.19680,29.90450 31.19680,29.90150',
    '31.18310,29.89540 31.18310,29.89720 31.18120,29.89720 31.18120,29.89540',
  ],
  buildings: [
    // the Pharos lighthouse
    '31.21420,29.88530 31.21420,29.88610 31.21330,29.88610 31.21330,29.88530',
    // the Museum and the Library, the royal palace, the Soma (Alexander's tomb), the theatre
    '31.20900,29.90960 31.20900,29.91100 31.20820,29.91100 31.20820,29.90960',
    '31.21050,29.91200 31.21050,29.91400 31.20950,29.91400 31.20950,29.91200',
    '31.19940,29.90550 31.19940,29.90650 31.19860,29.90650 31.19860,29.90550',
    '31.19500,29.90380 31.19500,29.90520 31.19400,29.90520 31.19400,29.90380',
    // the Serapeum, rebuilt by Ptolemy III, and the Emporion warehouses on the Great Harbour
    '31.18280,29.89580 31.18280,29.89700 31.18180,29.89700 31.18180,29.89580',
    '31.20150,29.89950 31.20150,29.90250 31.20050,29.90250 31.20050,29.89950',
  ],
  streets: [
    // the Heptastadion, seven stades out to Pharos
    '31.1990,29.8995 31.2080,29.8890',
    // the Canopic Way, west gate to the Canopic gate
    '31.1950,29.8720 31.1965,29.8850 31.1980,29.9010 31.2000,29.9150 31.2030,29.9300',
    // the street of the Soma, crossing it; the road to the Serapeum
    '31.2050,29.9040 31.1990,29.9060 31.1900,29.9080',
    '31.1965,29.8850 31.1900,29.8900 31.1830,29.8960',
  ],
  lanes: [
    '31.2010,29.8800 31.1880,29.8840',
    '31.2030,29.8950 31.1880,29.8990',
    '31.2070,29.9160 31.1900,29.9200',
    '31.1920,29.8800 31.1980,29.9300',
  ],
  walls: [
    // the Ptolemaic circuit round the land side
    '31.1990,29.8700 31.1930,29.8700 31.1830,29.8850 31.1840,29.9000 31.1850,29.9100 31.1900,29.9230 31.1950,29.9350 31.2110,29.9300',
  ],
  labels: [
    [31.2150, 29.8856, 'Pharos', 'place'],
    [31.2040, 29.8920, 'Heptastadion', 'street', -45],
    [31.2080, 29.9000, 'Great Harbour', 'water'],
    [31.2010, 29.8760, 'Eunostos harbour', 'water'],
    [31.2090, 29.9100, 'Museum and Library', 'place'],
    [31.2060, 29.9180, 'Brucheion', 'quarter'],
    [31.1825, 29.8985, 'Serapeum', 'place'],
    [31.1900, 29.8800, 'Rhakotis', 'quarter'],
    [31.1985, 29.9140, 'Canopic Way', 'street', -15],
  ],
};
