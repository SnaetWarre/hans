export const DOWNLOAD_MS = 1800;
export const TOTAL_CLICKS = 8;

export function validateAnswer(kind, answer) {
  const value = String(answer ?? "").trim().toLocaleLowerCase("nl");
  if (kind === "naam") return value === "hans";
  if (kind === "wiskunde") return value === "2" || value === "twee";
  return false;
}

const startScherm = `
  <p class="knipper">BELANGRIJKE MELDING!!!</p>
  <h1>HANS!!! JE HEBT IETS GEWONEN!!!</h1>
  <p>Ja. Die veel te grote doos. Die QR-code. Allemaal echt.</p>
  <p>Dit is geen scam. Waarschijnlijk.</p>
  <button type="button" data-actie="start">TOON MIJN CADEAU NU!!!</button>
`;

function invulScherm(kind, titel, tekst, label, hint, knop) {
  return `
    <p class="knipper">EVEN SERIEUS!!!</p>
    <h1>${titel}</h1>
    <p>${tekst}</p>
    <form data-kind="${kind}" novalidate>
      <label for="antwoord">${label}</label>
      <input id="antwoord" name="antwoord" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-describedby="hint fout">
      <p id="hint" class="hint">${hint}</p>
      <p id="fout" class="fout" role="alert" hidden></p>
      <button type="submit">${knop}</button>
    </form>
  `;
}

const schermen = {
  start: startScherm,
  naam: invulScherm(
    "naam",
    "Bijna daar. Nee, echt bijna.",
    "Onze zeer dure server moet eerst weten wie er klikt. De server is een laptop uit 2014, maar dat doet er niet toe.",
    "Wat is je voornaam?",
    "Het rijmt op Hans. Het is Hans.",
    "KONTROLEER MIJN IDENTITEIT"
  ),
  wiskunde: invulScherm(
    "wiskunde",
    "Nog één moeilijke vraag.",
    "Deze is wetenschappelijk nodig. Waarom? Omdat het kan.",
    "Hoeveel is 1 + 1?",
    "Het antwoord is niet “veel stress”.",
    "BEREKEN MIJN CADEAU"
  ),
  cookies: `
    <p class="knipper">COOKIES!!!</p>
    <h1>Deze website gebruikt cookies.</h1>
    <p>Wij gebruiken cookies om te controleren of je cookies accepteert. Daar zijn ze voor. Waarschijnlijk.</p>
    <button type="button" data-actie="cookies">ALLE COOKIES ACCEPTEREN</button>
    <button type="button" class="secundair" data-actie="cookies">ALLE COOKIES WEIGEREN<br><small>(zelfde resultaat)</small></button>
  `,
  captcha: `
    <p class="knipper">ANTI-ROBOT!!!</p>
    <h1>Klik op het enige echte cadeau.</h1>
    <p>De andere twee zijn geen cadeau. Eén daarvan is zelfs erger dan geen cadeau.</p>
    <div class="captcha-grid">
      <button type="button" class="captcha" data-captcha="boete">Een verkeersboete</button>
      <button type="button" class="captcha" data-captcha="doos">Een verdacht grote doos</button>
      <button type="button" class="captcha" data-captcha="update">Een Windows-update</button>
    </div>
    <p class="fout" role="alert" hidden></p>
    <button type="button" class="secundair" data-actie="verder" hidden>DAT WAS DUIDELIJK. VERDER.</button>
  `,
  knopjacht: `
    <p class="knipper">HEEL SIMPEL!!!</p>
    <h1>Klik gewoon op de groene knop.</h1>
    <p>Een kind van vier kan dit. Waarschijnlijk sneller dan jij.</p>
    <div class="jachtzone">
      <button type="button" class="ontwijk" data-actie="ontwijk">GROENE KNOP</button>
      <button type="button" class="lokknop" data-actie="lokknop">NIET KLIKKEN</button>
    </div>
    <p class="jachtstatus" role="status">Knopstatus: nog niet beschamend.</p>
  `,
  downloaden: `
    <p class="knipper">EVEN WACHTEN!!!</p>
    <h1>Je cadeau wordt uit de doos gehaald…</h1>
    <div class="lading" aria-hidden="true"><span></span></div>
    <p>99%… nog steeds 99%… technologie is geweldig.</p>
    <button type="button" class="secundair" data-actie="annuleer">ANNULEER CADEAU</button>
    <p class="annuleerstatus" role="status"></p>
  `,
  reclame: `
    <p class="knipper">LAATSTE RECLAME!!!</p>
    <h1>Nog één advertentie. Echt de laatste.</h1>
    <p>Je bent nu officieel 87% cadeau. Dat is niet hoe cadeaus werken, maar toch.</p>
    <p class="ragequote">“WAAR IS MIJN CADEAU MAN?”<br>— jij, waarschijnlijk, binnen 20 seconden</p>
    <div class="fakepopup">
      <button type="button" class="nepkruis boven" data-actie="nepkruis" aria-label="Nepkruisje">×</button>
      <b>SPECIAAL AANBOD!!!</b>
      <p>Koop nu niets en betaal ook niets. Alleen vandaag. Ook morgen.</p>
      <button type="button" class="nepdeal" data-actie="nepdeal">GRATIS KLIK</button>
      <button type="button" class="nepkruis onder" data-actie="nepkruis" aria-label="Nog een nepkruisje">×</button>
    </div>
    <p class="fout" role="alert" hidden></p>
    <button type="button" data-actie="sluit">JA TOON NU DAT CADEAU</button>
  `,
  cadeau: `
    <p class="knipper">TADAAA!!!</p>
    <h1>JULLIE GAAN NAAR DE VOETBAL!!!</h1>
    <img class="clublogo" src="./kaa-gent-logo.svg" alt="Zeer herkenbaar KAA Gent-logo">
    <p class="logouitleg">Hier is zelfs het logo. Ongeveer.</p>
    <div class="match">
      <strong>KAA GENT</strong>
      <span>tegen</span>
      <strong>ROYAL ANTWERP FC</strong>
    </div>
    <p class="datum">27 december · 18u30</p>
    <p class="stadion">Planet Group Arena</p>
    <p>Twee tickets. Eentje voor jou en eentje voor Warre.</p>
    <p>Je hoeft nu alleen nog te zeggen dat deze hele website fantastisch was.</p>
    <p class="handtekening">Fijne kerst, Hans!<br>Warre</p>
    <button type="button" class="secundair" data-actie="opnieuw">NOG EENS IRRITANT DOEN</button>
  `,
};

export function schermVoor(naam) {
  return schermen[naam] ?? schermen.start;
}

if (typeof document !== "undefined") {
  const scherm = document.querySelector("#scherm");
  let timer;
  let ontwekingen = 0;
  let laatsteOntwijking = 0;
  let lokklikken = 0;
  let annuleringen = 0;
  let nepgesloten = 0;

  function render(naam) {
    window.clearTimeout(timer);
    scherm.innerHTML = schermVoor(naam);
    scherm.dataset.stap = naam;
    window.scrollTo(0, 0);
    if (naam === "downloaden") {
      timer = window.setTimeout(() => render("reclame"), DOWNLOAD_MS);
    }
  }

  function zetFout(tekst) {
    const fout = scherm.querySelector(".fout");
    if (!fout) return;
    fout.textContent = tekst;
    fout.hidden = false;
  }

  function verplaatsOntwijkendeKnop(knop) {
    if (!knop || ontwekingen >= 4) return;
    const nu = performance.now();
    if (nu - laatsteOntwijking < 250) return;
    laatsteOntwijking = nu;
    ontwekingen += 1;
    const links = 4 + Math.floor(Math.random() * 38);
    const boven = 4 + Math.floor(Math.random() * 40);
    knop.style.insetInlineStart = `${links}%`;
    knop.style.insetBlockStart = `${boven}%`;
    const status = scherm.querySelector(".jachtstatus");
    const reacties = [
      "Knopstatus: de knop is bang geworden.",
      "Knopstatus: bijna. Voor een slak dan.",
      "Knopstatus: dit wordt kinderachtig.",
      "Knopstatus: oké, de knop heeft opgegeven.",
    ];
    status.textContent = reacties[Math.min(ontwekingen - 1, reacties.length - 1)];
    if (ontwekingen === 4) knop.textContent = "OKÉ. KLIK DAN.";
  }

  scherm.addEventListener("pointerover", (event) => {
    verplaatsOntwijkendeKnop(event.target.closest(".ontwijk"));
  });

  scherm.addEventListener("pointerdown", (event) => {
    const knop = event.target.closest(".ontwijk");
    if (!knop || ontwekingen >= 4) return;
    event.preventDefault();
    verplaatsOntwijkendeKnop(knop);
  });

  scherm.addEventListener("click", (event) => {
    const knop = event.target.closest("button");
    if (!knop) return;
    const actie = knop.dataset.actie;

    if (actie === "start") render("naam");
    if (actie === "cookies") render("captcha");
    if (actie === "verder") render("knopjacht");
    if (actie === "ontwijk") {
      if (ontwekingen >= 4) render("downloaden");
      else verplaatsOntwijkendeKnop(knop);
    }
    if (actie === "sluit") render("cadeau");
    if (actie === "opnieuw") {
      ontwekingen = 0;
      lokklikken = 0;
      annuleringen = 0;
      nepgesloten = 0;
      render("start");
    }

    if (knop.dataset.captcha) {
      const gekozen = knop.dataset.captcha;
      if (gekozen === "doos") {
        knop.classList.add("juist");
        scherm.querySelectorAll(".captcha").forEach((andere) => {
          if (andere !== knop) andere.disabled = true;
        });
        const verder = scherm.querySelector("[data-actie='verder']");
        verder.hidden = false;
        zetFout("Correct. Jammer genoeg betekent dat dat er nog meer knoppen aankomen.");
      } else {
        const antwoorden = {
          boete: "Een verkeersboete is geen cadeau. Ook al zit ze in een envelop.",
          update: "Een Windows-update is eerder een bedreiging dan een cadeau.",
        };
        zetFout(antwoorden[gekozen]);
      }
    }

    if (actie === "lokknop") {
      lokklikken += 1;
      const status = scherm.querySelector(".jachtstatus");
      const antwoorden = [
        "Er stond letterlijk NIET KLIKKEN.",
        "Je hebt opnieuw op NIET KLIKKEN geklikt. Opmerkelijk.",
        "Deze knop voelt zich nu persoonlijk aangevallen.",
      ];
      status.textContent = antwoorden[Math.min(lokklikken - 1, antwoorden.length - 1)];
    }

    if (actie === "annuleer") {
      annuleringen += 1;
      if (annuleringen < 3) {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => render("reclame"), DOWNLOAD_MS + 1000);
      } else if (annuleringen === 3) {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => render("reclame"), 500);
      }
      const status = scherm.querySelector(".annuleerstatus");
      const antwoorden = [
        "Annuleren is geannuleerd. Je cadeau heeft nu extra vertraging.",
        "Nog eens annuleren is ook geannuleerd. Indrukwekkend.",
        "De annuleerknop geeft het op. Zoals iedereen.",
      ];
      status.textContent = antwoorden[Math.min(annuleringen - 1, antwoorden.length - 1)];
      knop.textContent = "DEZE KNOP DOET NIETS";
    }

    if (actie === "nepkruis") {
      nepgesloten += 1;
      const antwoorden = [
        "Dat was een nepkruisje. Natuurlijk.",
        "Nog een nepkruisje. Ze doen hier allemaal niets.",
        "Je blijft nepkruisjes klikken. Respect.",
      ];
      zetFout(antwoorden[Math.min(nepgesloten - 1, antwoorden.length - 1)]);
    }

    if (actie === "nepdeal") {
      zetFout("Gefeliciteerd. Je hebt gratis geklikt. Deze klik was volledig gratis en nutteloos.");
    }
  });

  scherm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const kind = form.dataset.kind;
    const input = form.elements.namedItem("antwoord");
    if (!validateAnswer(kind, input.value)) {
      const fout = form.querySelector("#fout");
      const antwoorden = {
        naam: "Fout. Deze website heet letterlijk “Hans heeft gewonnen”.",
        wiskunde: "Wow. Fout. Misschien ben je toch een robot.",
      };
      fout.textContent = antwoorden[kind];
      fout.hidden = false;
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    render(kind === "naam" ? "wiskunde" : "cookies");
  });

  scherm.addEventListener("input", (event) => {
    event.target.removeAttribute("aria-invalid");
    const fout = scherm.querySelector("#fout");
    if (fout) fout.hidden = true;
  });
}
