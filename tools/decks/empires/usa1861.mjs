// The United States in 1861 empire deck: a history deck in the Grand Tour's past (design/historical-geography.md).
// A starting deck under North America; it gives the visas for Boston, Philadelphia, San Francisco, the Oregon Trail,
// Lewis and Clark and the first transcontinental railroad.
// The 34 states and the territories in spring 1861, as the Civil War began: Kansas had just joined, Dakota, Colorado
// and Nevada had just been organized, and Virginia still reached the Ohio. States use their postal codes.
// Write the C# with: node export-cs.mjs usa1861
import { pairs } from './empirelib.mjs';

export const meta = { className: 'UnitedStates1861Deck', title: 'The United States in 1861', year: 1861, tileSet: 'UnitedStates1861', summary: 'mean + 1 SD of reshuffles before a win is 1.5 (mean 0.79), 1 of 2000 stalled (continent measure: 5 days, no full days, seed 11, 4 players); 5 of 51 tiles have 2 copies' };

// [code, name, copies, capital, today]
export const provinces = [
  ['ME', 'Maine', 1, 'Augusta', 'Maine'],
  ['NH', 'New Hampshire', 1, 'Concord', 'New Hampshire'],
  ['VT', 'Vermont', 1, 'Montpelier', 'Vermont'],
  ['MA', 'Massachusetts', 1, 'Boston', 'Massachusetts'],
  ['RI', 'Rhode Island', 1, 'Providence and Newport', 'Rhode Island'],
  ['CT', 'Connecticut', 1, 'Hartford and New Haven', 'Connecticut'],
  ['NY', 'New York', 1, 'Albany', 'New York'],
  ['NJ', 'New Jersey', 1, 'Trenton', 'New Jersey'],
  ['PA', 'Pennsylvania', 1, 'Harrisburg', 'Pennsylvania'],
  ['DE', 'Delaware', 1, 'Dover', 'Delaware'],
  ['MD', 'Maryland', 1, 'Annapolis', 'Maryland'],
  ['VA', 'Virginia', 1, 'Richmond', 'Virginia and West Virginia'],
  ['NC', 'North Carolina', 1, 'Raleigh', 'North Carolina'],
  ['SC', 'South Carolina', 1, 'Columbia', 'South Carolina'],
  ['GA', 'Georgia', 1, 'Milledgeville', 'Georgia'],
  ['FL', 'Florida', 1, 'Tallahassee', 'Florida'],
  ['AL', 'Alabama', 1, 'Montgomery', 'Alabama'],
  ['MS', 'Mississippi', 1, 'Jackson', 'Mississippi'],
  ['LA', 'Louisiana', 1, 'Baton Rouge', 'Louisiana'],
  ['TX', 'Texas', 1, 'Austin', 'Texas'],
  ['AR', 'Arkansas', 1, 'Little Rock', 'Arkansas'],
  ['TN', 'Tennessee', 2, 'Nashville', 'Tennessee'],
  ['KY', 'Kentucky', 1, 'Frankfort', 'Kentucky'],
  ['OH', 'Ohio', 1, 'Columbus', 'Ohio'],
  ['IN', 'Indiana', 1, 'Indianapolis', 'Indiana'],
  ['IL', 'Illinois', 1, 'Springfield', 'Illinois'],
  ['MI', 'Michigan', 1, 'Lansing', 'Michigan'],
  ['WI', 'Wisconsin', 1, 'Madison', 'Wisconsin'],
  ['MN', 'Minnesota', 1, 'St. Paul', 'Minnesota'],
  ['IA', 'Iowa', 1, 'Des Moines', 'Iowa'],
  ['MO', 'Missouri', 2, 'Jefferson City', 'Missouri'],
  ['KS', 'Kansas', 1, 'Topeka', 'Kansas'],
  ['CA', 'California', 1, 'Sacramento', 'California'],
  ['OR', 'Oregon', 1, 'Salem', 'Oregon'],
  ['WAT', 'Washington Territory', 1, 'Olympia', 'Washington, Idaho and western Montana and Wyoming'],
  ['NET', 'Nebraska Territory', 2, 'Omaha', 'Nebraska and most of Wyoming'],
  ['DKT', 'Dakota Territory', 1, 'Yankton', 'the Dakotas and eastern Montana'],
  ['COT', 'Colorado Territory', 1, 'Colorado City', 'Colorado'],
  ['NVT', 'Nevada Territory', 1, 'Carson City', 'western Nevada'],
  ['UTT', 'Utah Territory', 1, 'Fillmore', 'Utah and eastern Nevada'],
  ['NMT', 'New Mexico Territory', 1, 'Santa Fe', 'New Mexico, Arizona and southern Nevada'],
  ['INT', 'Indian Territory', 1, 'Tahlequah', 'eastern Oklahoma'],
];

export const borders = pairs(`
  ME-NH NH-VT NH-MA VT-MA VT-NY MA-NY MA-CT MA-RI RI-CT CT-NY NY-NJ NY-PA NJ-PA NJ-DE PA-DE PA-MD PA-VA PA-OH DE-MD MD-VA
  VA-OH VA-KY VA-TN VA-NC NC-TN NC-GA NC-SC SC-GA GA-TN GA-AL GA-FL FL-AL AL-TN AL-MS MS-TN MS-AR MS-LA LA-AR LA-TX
  TX-AR TX-INT TX-NMT AR-TN AR-MO AR-INT TN-KY TN-MO KY-OH KY-IN KY-IL KY-MO OH-IN OH-MI IN-IL IN-MI IL-MO IL-IA IL-WI
  MI-WI WI-IA WI-MN MN-IA MN-DKT IA-MO IA-NET IA-DKT MO-INT MO-KS MO-NET KS-NET KS-COT KS-INT NET-COT NET-DKT NET-UTT
  NET-WAT DKT-WAT COT-UTT COT-NMT NVT-CA NVT-OR NVT-UTT NVT-NMT NVT-WAT WAT-OR WAT-UTT UTT-NMT NMT-CA CA-OR
`);

// [code, name, copies, provinces on it]
export const links = [
  ['$ATL', 'The Atlantic coast', 2, ['ME', 'NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA', 'FL']],
  ['$GUL', 'The Gulf of Mexico', 1, ['FL', 'AL', 'MS', 'LA', 'TX']],
  ['$MIS', 'The Mississippi', 2, ['MN', 'WI', 'IA', 'IL', 'MO', 'KY', 'TN', 'AR', 'MS', 'LA']],
  ['$OHR', 'The Ohio River', 1, ['PA', 'VA', 'OH', 'KY', 'IN', 'IL']],
  ['$GLK', 'The Great Lakes', 1, ['NY', 'PA', 'OH', 'MI', 'IN', 'IL', 'WI', 'MN']],
  ['$PAC', 'The Pacific coast', 1, ['CA', 'OR', 'WAT']],
  ['$ORT', 'The Oregon Trail', 1, ['MO', 'KS', 'NET', 'WAT', 'OR']],
  ['$OVL', 'The Butterfield Overland Mail', 1, ['MO', 'AR', 'INT', 'TX', 'NMT', 'CA']],
  ['$PNY', 'The Pony Express', 1, ['MO', 'KS', 'NET', 'UTT', 'NVT', 'CA']],
];
