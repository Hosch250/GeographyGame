// San Francisco in 1849, the gold rush boomtown: tents and frame houses round the Portsmouth Square plaza, Yerba Buena
// Cove reaching Montgomery Street, Long Wharf running out to the anchored ships, and the ships abandoned by their crews
// and beached as stores and lodgings. Everything east of Montgomery Street is landfill since.
export default {
  sources: 'Portsmouth Square and the street grid (OpenStreetMap); the cove after the U.S. Coast Survey chart of 1853 and the Gold Rush shoreline maps of the San Francisco Maritime park',
  water: [
    // Yerba Buena Cove, from Clark's Point to Rincon Point
    '37.7988,-122.4005 37.7965,-122.4020 37.7940,-122.4028 37.7915,-122.4025 37.7895,-122.4000 37.7880,-122.3960 37.7875,-122.3920 37.7860,-122.3850 37.7930,-122.3850 37.8000,-122.3920 37.8030,-122.3980',
  ],
  built: [
    '37.7990,-122.4100 37.7990,-122.4010 37.7940,-122.4030 37.7900,-122.4030 37.7880,-122.4080 37.7930,-122.4110',
    // Happy Valley's tents south of Market Street, Sydney-Town under Telegraph Hill
    '37.7900,-122.4010 37.7900,-122.3950 37.7860,-122.3950 37.7860,-122.4010',
    '37.8010,-122.4070 37.8010,-122.4020 37.7990,-122.4020 37.7990,-122.4070',
  ],
  squares: [
    // the Plaza, Portsmouth Square
    '37.79530,-122.40620 37.79530,-122.40500 37.79430,-122.40500 37.79430,-122.40620',
  ],
  buildings: [
    // the El Dorado, Parker House and other gambling saloons on the plaza; the custom house
    '37.79480,-122.40540 37.79480,-122.40500 37.79440,-122.40500 37.79440,-122.40540',
    '37.79510,-122.40550 37.79510,-122.40500 37.79490,-122.40500 37.79490,-122.40550',
    // the Niantic and the other beached ships at Clay and Sansome, and those moored in the cove
    '37.79510,-122.40120 37.79510,-122.40080 37.79490,-122.40080 37.79490,-122.40120',
    '37.79470,-122.39950 37.79470,-122.39920 37.79450,-122.39920 37.79450,-122.39950',
    '37.79620,-122.39730 37.79620,-122.39700 37.79600,-122.39700 37.79600,-122.39730',
    '37.79390,-122.39830 37.79390,-122.39800 37.79370,-122.39800 37.79370,-122.39830',
  ],
  streets: [
    // Long Wharf (Commercial Street), out into the cove
    '37.7940,-122.4028 37.7942,-122.4000 37.7945,-122.3975 37.7947,-122.3950',
    // Kearny, Clay, Washington, Montgomery, Sacramento, California, and Jasper O'Farrell's Market Street
    '37.7990,-122.4060 37.7890,-122.4040',
    '37.7948,-122.4110 37.7944,-122.4028',
    '37.7958,-122.4110 37.7955,-122.4020',
    '37.7988,-122.4030 37.7900,-122.4030',
    '37.7932,-122.4110 37.7928,-122.4030',
    '37.7922,-122.4110 37.7918,-122.4028',
    '37.7900,-122.4005 37.7860,-122.4060 37.7820,-122.4110 37.7760,-122.4180',
  ],
  lanes: [
    '37.7990,-122.4085 37.7890,-122.4070',
    '37.7990,-122.4105 37.7890,-122.4095',
    '37.7968,-122.4110 37.7966,-122.4040',
    '37.7978,-122.4110 37.7976,-122.4030',
    '37.7900,-122.3990 37.7870,-122.3960',
  ],
  labels: [
    [37.7948, -122.4056, 'the Plaza', 'place'],
    [37.7950, -122.3990, 'Long Wharf', 'street', -3],
    [37.7920, -122.3960, 'Yerba Buena Cove', 'water'],
    [37.8024, -122.4058, 'Telegraph Hill', 'place'],
    [37.7880, -122.3990, 'Happy Valley', 'quarter'],
    [37.8000, -122.4045, 'Sydney-Town', 'quarter'],
    [37.7860, -122.3920, 'Rincon Point', 'place'],
    [37.7830, -122.4100, 'Market Street', 'street', 50],
  ],
};
