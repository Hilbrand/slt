<script setup lang="ts">

</script>

<template>
  <article class="tekst">
  <section>
    <h3>Over deze website</h3>
    <p>Op deze website staat de informatie over getelde toegankelijkheden
    van stemlokalen per gemeente.
    De informatie is zowel grafisch als in tabel formaat beschikbaar
    en kan als csv bestand gedownload worden.
    Ook worden de statistieken per gemeente op een kaart getoond.
    Deze informatie is gebaseerd op gegevens over stemlokalen die gemeenten hebben aangeleverd
    aan <a href="https://WaarIsMijnStemlokaal.nl" target="_blank"
    >https://WaarIsMijnStemlokaal.nl</a>.</p>
    <p>Vooraf aan een verkiezing worden de gegevens dagelijks (in de avond)
    automatisch geupdate met de meest recente gegevens.
    De voortgang van welke en hoeveel gemeenten hebben aangeleverd is te volgen
    op de voortgangspagina. Klik op het icon &#x1F4C8; boven in het menu voor deze
    informatie.</p>
    <p>'Waar is Mijn Stemlokaal' is een website van <a href="https://openstate.eu/" target="_blank">Open State Foundation (OSF)</a>.
    De website hier is niet verbonden aan (OSF).</p>
  </section>
  <section>
    <h3>Uitleg Niet verplichte toegankelijkheden</h3>
    <p><b>Niet verplichte toegankelijkheden</b> is de som van alle toegankelijkheden behalve de verplichte
        <i>Toegankelijk voor mensen met een lichamelijke beperking</i>.
        In dit cijfer wordt van de verschillende toiletten, alleen het getal van
         <i>Toilet</i> meegeteld. Dit om dubbeltelling te voorkomen.
        Voor <i>Gebarentolk</i> wordt de som van <i>Gebarentolk op locatie</i> 
        en <i>Gebarentolk op afstand</i> geteld.
        Dit omdat als er een gebarentolk aanwezig is het een van beide is,
        nooit beide varianten.  
    </p>
  </section>
  <section>
    <h3>Achtergrond</h3>
  <p>Deze website is gebouwd door Hilbrand Bouwkamp.
    De broncode van deze website is te vinden op <a href="https://github.com/hilbrand/slt" target="_blank"
    >https://github.com/hilbrand/slt</a>.
    Voor meer informatie over deze website e-mail naar: <a href="mailto:slt@h72.nl">slt@h72.nl</a>.
  </p>
  </section>
</article>
</template>

<style lang="css" scoped>
.tekst {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  max-width: 800px;
  padding-inline: 1.5rem;
  min-height: calc(100dvh - 130px);
  margin: 0 auto;
}
</style>