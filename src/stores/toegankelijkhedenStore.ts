import { defineStore } from "pinia";
import type { GemeenteDataType, ToegankelijkheidType, ToegankelijkheidAreaType } from "@/types";
import { GEEN_VERKIEZING } from "@/ts/types";

function getData(key: string | undefined, gemeenteData: GemeenteDataType): ToegankelijkheidAreaType | undefined {
  if (key === undefined || (gemeenteData && gemeenteData[key] && gemeenteData[key][1] === GEEN_VERKIEZING)) {
    return undefined;
  } else if (gemeenteData && !gemeenteData[key] && key == '1696') {
    return getData('0402', gemeenteData);
  } else {
    return gemeenteData[key];
  }
}

/**
 * Store voor toegankelijkheden per gemeente.
 */
export const useToegankelijkhedenStore = defineStore("toegankelijkheden", {
  state: () => ({
    resource_id: "",
    verkiezing: "",
    gemeenten: [],
    nationaal: ["", 0, {}] as ToegankelijkheidAreaType,
    atLeastOne: ["", 0, {}] as ToegankelijkheidAreaType,
    gemeenteData: {} as GemeenteDataType,
    nietDeelnemendeGemeenten: [] as string[],
    ontbrekendeGemeenten: [] as string[],
  }),

  actions: {
    async leesGemeentenCsv(csv: string): Promise<string[]> {
        try {
          const data = await fetch(csv);
          const gemeenten = await data.text();

          if (gemeenten.includes('html')) {
            return [];
          }
          return gemeenten == "" ? [] : gemeenten.split('\n');
        } catch(error) {
          console.log(`"Fout bij laden ${csv} gemeenten:"`, error);
          return [];
        }
    },
    async loadData(verkiezing: string) {
      try {
        const data = await fetch(verkiezing + "/stemlokalen.json");
        const json = await data.json();
        this.resource_id = json.resource_id;
        this.gemeenteData = json.data;
        this.nationaal = json.nationaal || ["", 0, {}];
        this.atLeastOne = json.atLeastOne || ["", 0, {}];
        const dataGemeenten = await fetch(verkiezing + "/gemeenten.json");
        this.gemeenten = await dataGemeenten.json();
        this.nietDeelnemendeGemeenten = await this.leesGemeentenCsv(verkiezing + "/niet-deelnemende-gemeenten.csv");
        this.ontbrekendeGemeenten = await this.leesGemeentenCsv(verkiezing + "/ontbrekende_gemeenten.csv");
        this.verkiezing = verkiezing;
      } catch (error) {
        console.error("De gegevens konden niet worden ingelezen:", error);
      }
    },
  },

  getters: {
    getAtLeastOne: (state) => (): ToegankelijkheidAreaType => state.atLeastOne,
    getNationaal: (state) => (): ToegankelijkheidAreaType => state.nationaal,
    getGemeenten: (state) => () => state.gemeenten,
    getGemeenteData: (state) => (): GemeenteDataType => state.gemeenteData,
    getGemeenteName:
      (state) =>
      (key: string | undefined): string =>
        state.gemeenteData
          ? (key === undefined || !(key in state.gemeenteData)
            ? (key === 'nationaal' ? "Alle stemlokalen" : "")
            : state.gemeenteData[key][0])
          : (state.gemeenten.filter(g => g[0] === key)[0][1]),
    isDoetNietMee: (state) => (key: string | undefined): boolean => 
      key === undefined || (state.gemeenteData && state.gemeenteData[key] && state.gemeenteData[key][1] === GEEN_VERKIEZING),
    getStemlokalen: (state) => (key: string | undefined): number => {
      const aantal = getData(key, state.gemeenteData)?.[1];

      return typeof aantal === 'number' ? aantal : 0;
    },
    getResourceId: (state) => (): string => state.resource_id,
    getToegankelijkheden: (state) => (key: string | undefined): ToegankelijkheidType =>
      getData(key, state.gemeenteData)?.[2] ?? {},
    getOntbrekendeGemeenten: (state) => (): string[] => state.ontbrekendeGemeenten,
    getNietDeelnemendeGemeenten: (state) => (): string[] => state.nietDeelnemendeGemeenten,
    isNietDeelnemendeGemeente: (state) => (naam: string): boolean => state.nietDeelnemendeGemeenten.includes(naam),
    isDataForVerkiezing:
      (state) =>
      (verkiezing: string): boolean =>
        state.verkiezing === verkiezing,
    loadedVerkiezing: (state) => () => state.verkiezing,

  },
});
