import { defineStore } from "pinia";
import { GeoJSON } from "ol/format";
import { GEMEENTEN_GEOMETRY, type VerkiezingID } from "@/ts/types";

type DataMap = { [key: string]: string };

/**
 * Store voor gemeenten om gemeente te koppelen aan wijk.
 */
export const useGemeentenStore = defineStore("gemeenten", {
  state: () => ({
    dataMap: {} as DataMap,
  }),

  actions: {
    async loadData() {
      try {
        const data = await fetch("gemeenten.geojson");
        const json = await data.json();
        const geojson = new GeoJSON().readFeatures(json);
        geojson.forEach((f) => (this.dataMap[f.getProperties()["c"]] = f.getProperties()["n"]));
      } catch (error) {
        console.error("Failed to load data:", error);
      }
    },
  },

  getters: {
    getGemeente: (state) => (key: string | undefined, verkiezing: VerkiezingID | undefined) =>
      key === undefined || verkiezing === undefined
        ? ""
        : GEMEENTEN_GEOMETRY[verkiezing] === '2027' && key === '1696' ? state.dataMap['0402'] : state.dataMap[key],
  },
});
