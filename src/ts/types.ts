export const PAGINA_IDS = ["eml", "gemeente", "kaart", "start", "tg", "voortgang", "over"] as const;

export type PaginaID = (typeof PAGINA_IDS)[number];

export const VERKIEZING_IDS = ["ep2024", "tk2025", "gr2026", "ps2027"] as const;

export type VerkiezingID = (typeof VERKIEZING_IDS)[number];

export type VerkiezingType = {
  naam: string,
  datum: Date,
  aantalGemeenten: number,
};

export const VERKIEZINGEN: Record<VerkiezingID, VerkiezingType> = {
  ep2024: {
    naam: "Europees Parlement 2024",
    datum: new Date(2024, 4, 6),
    aantalGemeenten: 345,
  },
  tk2025: {
    naam: "Tweede Kamer 2025",
    datum: new Date(2025, 9, 29),
    aantalGemeenten: 345,
  },
  gr2026: {
    naam: "Gemeenteraad 2026",
    datum: new Date(2026, 2, 18),
    aantalGemeenten: 340,
  },
  ps2027: {
    naam: "Provinciale Staten 2027",
    datum: new Date(2027, 2, 17),
    aantalGemeenten: 344,
  }
};

export const GEMEENTE_GEO_YEARS = ["2026", "2027"] as const;
export type GemeenteGeoYearType = (typeof GEMEENTE_GEO_YEARS)[number];

export const GEMEENTEN_GEOMETRY: Record<VerkiezingID, GemeenteGeoYearType> = {
  ep2024: "2026",
  tk2025: "2026",
  gr2026: "2026",
  ps2027: "2027",
};

export const TOEGANKELIJKHEDEN_IDS = [
  "lb",
  "ov",
  "tt",
  "gt",
  "to",
  "ho",
  "pd",
  "pa",
  "gi",
  "gu",
  "kb",
  "kg",
  "sa",
  "gl",
  "ga",
  "gs",
  "as",
  "nv",
] as const;

export type ToegankelijkhedenID = (typeof TOEGANKELIJKHEDEN_IDS)[number];

/**
 * Conversie map van key naar omschrijving toegankelijkheidscategorieen.
 */
export const TOEGANKELIJKHEDEN: Record<ToegankelijkhedenID, string> = {
  lb: "Toegankelijk voor mensen met een lichamelijke beperking",
  ov: "Toegankelijke ov-halte",
  tt: "Toegankelijk Toilet",
  gt: "Genderneutraal Toilet",
  to: "Toilet",
  ho: "Host",
  pd: "Prokkelduo",
  pa: "Prikkelarm",
  gi: "Geleidelijnen binnen",
  gu: "Geleidelijnen buiten",
  kb: "Kandidatenlijst in braille",
  kg: "Kandidatenlijst met grote letters",
  sa: "Stemmal met audio-ondersteuning",
  gl: "Gebarentolk (NGT) op locatie",
  ga: "Gebarentolk (NGT) op afstand",
  gs: "Gebarentalig stembureaulid (NGT)",
  as: "Akoestiek geschikt voor slechthorenden",
  nv: "Niet verplichte toegankelijkheden",
};

export enum Visualisatie {
 TABEL = "TABEL",
 GRAFIEK = "GRAFIEK",
};

export const DEFAULT_PAGINA = "start" as PaginaID;
export const DEFAULT_VERKIEZING = "gr2026";
export const DEFAULT_GEMEENTE = "0518"; // Den Haag
export const DEFAULT_TOEGANKELIJKHEID = "lb";
export const DEFAULT_VISUALISATIE = Visualisatie.GRAFIEK;
export const EML_BESCHIKBAAR = ['ep2024'];
export const GEEN_VERKIEZING = "geen verkiezing";

export interface InformatieType {
  pagina: PaginaID;
  verkiezing: VerkiezingID;
  gemeente: string;
  toegankelijkheid: ToegankelijkhedenID;
  percentage: number;
  visualisatie: Visualisatie;
}

export type ToegankelijkheidDataType = {
  j? : number;
  ""?: number;
  n?: number;
};

export type ToegankelijkheidDataTypeKey = keyof ToegankelijkheidDataType;

export type ToegankelijkheidType = { [tg:string]: ToegankelijkheidDataType };
export type ToegankelijkheidAreaType = [string, number | string, ToegankelijkheidType?];

export type GemeenteDataType = {
  [gmcode: string]: ToegankelijkheidAreaType;
};

export type ToegankelijkhedenDataType = {
  resource_id: string;
  data: GemeenteDataType;
};

export type LegendaTextType = {
  ja: string;
  nee: string;
  onbekend: string;
  geenGegevens: string;
  titel: boolean;
};

export const hoofdRegelToegankelijkheidCsv =
  ['Toegankelijkheid', 'Aanwezig', 'Onbekend', 'Afwezig'];

export const hoofdRegelGemeenteCsv =
  ['Gemeente', 'Aanwezig', 'Onbekend', 'Afwezig'];

export interface RegelDataCsv {
  (): string[][];
};
