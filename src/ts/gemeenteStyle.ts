import { type Ref } from "vue";
import { GEEN_VERKIEZING, GEMEENTEN_GEOMETRY, type GemeenteDataType, type ToegankelijkhedenID, type VerkiezingID } from "@/ts/types";
import type { FeatureLike } from "ol/Feature";
import Fill from "ol/style/Fill";
import Stroke from "ol/style/Stroke";
import Style from "ol/style/Style";

export const kleur_onbekend = "#ed3";
const kleur_ja = "#595";
const kleur_nee = "#e11";
const kleur_geen_gegevens = "#7774";
const kleur_geen_verkiezing = "#fff";
const verberg_geometry = new Style();

export function isBovenPercentage(data: GemeenteDataType, gem: string, tg: ToegankelijkhedenID | undefined, percentage: number) {
  if (!data || !gem || !tg) {
    return { total: 0, above: false };
  }
  const tgData = data[gem] && data[gem][2] && data[gem][2][tg];
  const amount = tgData?.j || 0;
  const totaal = data[gem] && typeof data[gem][1] === 'number' ? data[gem][1] : 1;
  const bovenPercentage = Math.ceil((amount * 100) / totaal) >= percentage;
  return { totaal: totaal, bovenPercentage: bovenPercentage };
}

export function createGemeenteStyleFunction(
  data: Ref<GemeenteDataType>,
  verkiezing: Ref<VerkiezingID>,
  tg: Ref<ToegankelijkhedenID>,
  percentage: Ref<number>,
) {
  return (feature: FeatureLike, _resolution: number): Style => {
    const geo = feature.get("g");

    if (geo && GEMEENTEN_GEOMETRY[verkiezing.value] != geo) {
      return verberg_geometry;
    }
    const gem = feature.get("c");
    const { totaal, bovenPercentage } = isBovenPercentage(data.value, gem, tg.value, percentage.value);
    let kleur: string;

    if (bovenPercentage) {
      kleur = kleur_ja;
    } else if (data.value[gem]) {
      if (data.value[gem][1] === GEEN_VERKIEZING) {
        kleur = kleur_geen_verkiezing;
      } else {
        kleur = data.value[gem][2]
            ? (data.value[gem][2][tg.value]?.n === totaal ? kleur_nee : kleur_onbekend)
            : kleur_geen_gegevens;
      }
    } else {
      kleur = kleur_geen_gegevens;
    }
    return new Style({
      fill: new Fill({
        color: kleur,
      }),
      stroke: new Stroke({
        color: "#333",
        width: 0.6,
      }),
    });
  };
}
