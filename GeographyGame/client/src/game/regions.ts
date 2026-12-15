// The API's Tile has no region, so the band colour and label come from this static map (North America only for now).

export type Region = { name: string; color: string };

const REGIONS = {
  northAmerica: { name: "N. America", color: "#e76f51" },
  centralAmerica: { name: "C. America", color: "#e9a03b" },
  caribbean: { name: "Caribbean", color: "#2a9d8f" },
  transport: { name: "Transport", color: "#4f7cac" },
  unknown: { name: "Unknown", color: "#8fa3bd" },
} satisfies Record<string, Region>;

const BY_ISO: Record<string, Region> = {};
const assign = (region: Region, isos: string) => isos.split(" ").forEach((iso) => (BY_ISO[iso] = region));

assign(REGIONS.northAmerica, "USA CAN MEX GRL BMU SPM");
assign(REGIONS.centralAmerica, "BLZ GTM SLV HND NIC CRI PAN");
assign(
  REGIONS.caribbean,
  "AIA ATG ABW BHS BRB BQ-BO VGB CYM CUB CUW DMA DOM GRD GLP HTI JAM MTQ MSR PRI BLM KNA LCA MAF VCT SXM TTO TCA VIR",
);

/** Transport tiles ("$" codes) link countries but cannot start or end a winning route. */
export const isTransport = (iso: string) => iso.startsWith("$");

export function regionOf(iso: string): Region {
  return isTransport(iso) ? REGIONS.transport : (BY_ISO[iso] ?? REGIONS.unknown);
}

const CODE_OVERRIDES: Record<string, string> = { "BQ-BO": "BON" };

/** The short code printed on a tile: transport tiles drop the "$", odd ISO codes get a 3-letter form. */
export function displayCode(iso: string): string {
  return CODE_OVERRIDES[iso] ?? iso.replace(/^\$/, "");
}
