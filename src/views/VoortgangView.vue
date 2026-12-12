<script setup lang="ts">
import { useToegankelijkhedenStore } from "@/stores/toegankelijkhedenStore";
import { DEFAULT_VERKIEZING, type InformatieType, type VerkiezingID } from "@/ts/types";
import { leesCsv, maakGrafiek, type GemeentenGepubliceerdItem } from "@/ts/voortgangGrafiek";
import { computed, onMounted, onUnmounted, onUpdated, ref, watch } from "vue";

const props = defineProps<{
  informatie: InformatieType;
}>();

const ggGrafiek = ref(null);
const ingelezenVerkiezing = ref<VerkiezingID>(DEFAULT_VERKIEZING);
const gegevens = ref<GemeentenGepubliceerdItem[] | null>(null);

const toegankelijkhedenStore = useToegankelijkhedenStore();

const nietDeelnemendeGemeenten = computed<string[]>(() =>
  toegankelijkhedenStore.getNietDeelnemendeGemeenten(),
);

const ontbrekendeGemeenten = computed<string[]>(() =>
  toegankelijkhedenStore.getOntbrekendeGemeenten(),
);

async function tekenGrafiek(): Promise<void> {
  let nietIngelezen = ingelezenVerkiezing.value != props.informatie.verkiezing && props.informatie.verkiezing != null;

  if (gegevens.value == null || nietIngelezen) {
    ingelezenVerkiezing.value = props.informatie.verkiezing;
    gegevens.value = await leesCsv(ingelezenVerkiezing.value);
    nietIngelezen = false;
  }
  if (!nietIngelezen && ggGrafiek.value !== null && gegevens.value?.length > 0) {
    console.log("ggGrafiek.value:", ggGrafiek.value)
    maakGrafiek(ingelezenVerkiezing.value, gegevens.value, ggGrafiek.value, window.innerWidth);
  }
}

watch(
  () => props.informatie,
  (newState) => {
    if (newState) {
      tekenGrafiek();
    }
  },
  { immediate: true, deep: true },
);

watch(
  () => ggGrafiek,
  (_) => tekenGrafiek(),
  {  deep: true },
);

function resize() {
  tekenGrafiek();
}

onMounted(() => {
  window.addEventListener("resize", resize);
});
onUnmounted(() => {
  window.removeEventListener("resize", resize);
});
</script>

<template>
  <div class="midden">
    <template v-if="gegevens && gegevens[0]?.datum === undefined">
      <h3>Er zijn nog geen gegevens beschikbaar voor deze verkiezing</h3>
    </template>
    <template v-else>
      <template v-if="props.informatie.verkiezing != 'ep2024'">
        <h3>Aantal gemeenten die gegevens hebben gepubliceerd</h3>
        <div style="margin-left: 10px" ref="ggGrafiek"></div>
        <h3 v-if="ontbrekendeGemeenten?.length !== 0">
          Ontbrekende gemeenten ({{ (ontbrekendeGemeenten?.length || 1) - 1 }})
        </h3>
        <table>
          <tr v-for="g in ontbrekendeGemeenten" :key="g as string">
            <td>{{ g }}</td>
          </tr>
        </table>
      </template>
      <div v-else class="midden">
        <h3>Voortgangsinformatie was nog niet op deze site beschikbaar voor deze verkiezingen.</h3>
      </div>
      <h3 v-if="nietDeelnemendeGemeenten?.length !== 0">
        Gemeenten die niet zelf de gegevens hebben aangeleverd ({{
          (nietDeelnemendeGemeenten?.length || 1) - 1
        }})
      </h3>
      <table>
        <tr v-for="g in nietDeelnemendeGemeenten" :key="g as string">
          <td>{{ g }}</td>
        </tr>
      </table>
      <p v-if="gegevens">
        De getoonde voortgang is vanaf ({{ new Intl.DateTimeFormat("nl-NL").format(gegevens[0]?.datum) }}).
        Vanaf dat moment zijn de gegevens via deze site bijgehouden.
      </p>
    </template>
  </div>
</template>

<style scoped>
.midden {
  width: 100%;
  display: grid;
}

.midden > * {
  justify-self: center;
}

@media (max-width: 590px) {
  .midden > h3 {
    margin-left: 20px;
  }
}
.midden p {
  margin: 10px;
  margin-top: 20px;
}
</style>
