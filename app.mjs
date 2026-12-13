export const DOWNLOAD_MS = 1800;
export const TOTAL_CLICKS = 3;

const startScherm = `
  <p class="knipper">BELANGRIJKE MELDING!!!</p>
  <h1>HANS!!! JE HEBT IETS GEWONEN!!!</h1>
  <p>Ja. Die veel te grote doos. Die QR-code. Allemaal echt.</p>
  <p>Dit is geen scam. Waarschijnlijk.</p>
  <button type="button" data-actie="start">TOON MIJN CADEAU NU!!!</button>
`;

const schermen = {
  start: startScherm,
  controle: `
    <p class="knipper">SPAMCONTROLE!!!</p>
    <h1>Bevestig dat u Hans bent.</h1>
    <p>Deze zeer geavanceerde veiligheidscontrole is nodig. Anders krijgt een vreemde misschien gratis voetbaltickets. Dat kan natuurlijk niet.</p>
    <button type="button" data-actie="ja">JA, IK BEN HANS</button>
    <button type="button" class="secundair" data-actie="nee">NEE, IK BEN EEN INDRINGER</button>
    <p class="fout" hidden></p>
  `,
  downloaden: `
    <p class="knipper">EVEN WACHTEN!!!</p>
    <h1>Uw cadeau wordt gedownload…</h1>
    <div class="lading" aria-hidden="true"><span></span></div>
    <p>99%… nog steeds 99%… ja, echt hoor…</p>
  `,
  reclame: `
    <p class="knipper">LAATSTE RECLAME!!!</p>
    <h1>Deze cadeauservice wordt u aangeboden door Warre.</h1>
    <p>Warre™: grootse dozen, kleine cadeaus en veel te veel verpakking sinds deze kerst.</p>
    <div class="fakepopup">
      <b>SPECIAAL AANBOD!!!</b>
      <p>Koop nu niets en betaal ook niets.</p>
    </div>
    <button type="button" data-actie="sluit">SLUIT RECLAME EN TOON CADEAU</button>
  `,
  cadeau: `
    <p class="knipper">TADAAA!!!</p>
    <h1>JULLIE GAAN NAAR DE VOETBAL!!!</h1>
    <div class="match">
      <strong>KAA GENT</strong>
      <span>tegen</span>
      <strong>ROYAL ANTWERP FC</strong>
    </div>
    <p class="datum">27 december · 18u30</p>
    <p class="stadion">Planet Group Arena</p>
    <p>Twee tickets. Eentje voor jou en eentje voor Warre.</p>
    <p>Die belachelijk grote doos was dus ergens toch nuttig.</p>
    <p class="handtekening">Fijne kerst, Hans!<br>Warre</p>
    <button type="button" class="secundair" data-actie="opnieuw">NOG EENS IRRITANT DOEN</button>
  `,
};

export function schermVoor(naam) {
  return schermen[naam] ?? schermen.start;
}

if (typeof document !== "undefined") {
  const scherm = document.querySelector("#scherm");
  let neeKliks = 0;
  let timer;

  function render(naam) {
    window.clearTimeout(timer);
    scherm.innerHTML = schermVoor(naam);
    scherm.dataset.stap = naam;
    scherm.querySelector("h1")?.focus?.();
  }

  scherm.addEventListener("click", (event) => {
    const knop = event.target.closest("button[data-actie]");
    if (!knop) return;

    const actie = knop.dataset.actie;
    if (actie === "start") render("controle");
    if (actie === "ja") {
      render("downloaden");
      timer = window.setTimeout(() => render("reclame"), DOWNLOAD_MS);
    }
    if (actie === "nee") {
      neeKliks += 1;
      const fout = scherm.querySelector(".fout");
      fout.hidden = false;
      fout.textContent = neeKliks === 1
        ? "FOUT!!! Alleen Hans komt verder. Klik dus gewoon ja."
        : `FOUT!!! Nog steeds niet. Dit is al ${neeKliks} keer mis. Ja klikken is gratis.`;
    }
    if (actie === "sluit") render("cadeau");
    if (actie === "opnieuw") {
      neeKliks = 0;
      render("start");
    }
  });
}
