export const TOTAL_STEPS = 10;
export const BLACKOUT_MS = 3600;

export function validateAnswer(kind, answer) {
  const value = String(answer ?? "").trim().toLocaleLowerCase("nl");
  if (kind === "name") return value === "hans";
  if (kind === "postcode") return value === "9000";
  if (kind === "ready") return value === "ja";
  return false;
}

// No network calls, analytics, or stored answers. Refresh starts a fresh present.
if (typeof document !== "undefined") {
  const app = document.querySelector("#app");
  const screen = document.querySelector("#screen");
  const label = document.querySelector("#step-label");
  const progress = document.querySelector("#progress");
  const blackout = document.querySelector("#blackout");
  let step = 1;
  let knots = 0;
  let selected = false;
  let revealing = false;

  const button = (text) => `<button class="primary" type="button" data-next>${text}</button>`;
  const title = (text, description) => `<h1 id="heading" tabindex="-1">${text}</h1><p class="intro">${description}</p>`;

  function inputScreen(kind, heading, description, field, hint, submit, inputMode = "text") {
    return `${title(heading, description)}<form data-kind="${kind}" novalidate><label for="answer">${field}</label><input id="answer" name="answer" type="text" inputmode="${inputMode}" ${kind === "postcode" ? 'pattern="[0-9]{4}"' : 'maxlength="40"'} autocomplete="off" autocapitalize="${kind === "postcode" ? "off" : "words"}" spellcheck="false" enterkeyhint="go" aria-describedby="hint error"><p id="hint" class="hint">${hint}</p><p id="error" class="error" role="alert" hidden></p><button class="primary" type="submit">${submit}</button></form>`;
  }

  const screens = {
    1: () => `${title("Awel, Hans.", "Al dat papier voor een QR-code.<br>Ik zou ook even twijfelen.")}${button("Er zal toch iets in zitten")}`,
    2: () => inputScreen("name", "Eerst even dit.", "Voor wie is dit cadeau? Kwestie dat ik niet de verkeerde Hans lastigval.", "Je voornaam", "Niet je pincode. Gewoon je naam.", "Dat ben ik"),
    3: () => `${title("Ben jij een robot?", "Je hebt net een QR-code gescand. Dat is alvast verdacht modern.")}<div class="choices"><button type="button" class="choice" data-choice="robot" aria-pressed="false">Nee. Gewoon Hans.</button><button type="button" class="choice" data-choice="robot" aria-pressed="false">Hans, maar licht geïrriteerd.</button></div><p class="feedback" id="feedback" role="status" hidden></p><div id="choice-next" hidden>${button("Mogen we verder?")}</div>`,
    4: () => `${title("Wat denk je zelf?", "Wat zou erin zitten? De doos telt niet mee als cadeau.")}<div class="choices"><button type="button" class="choice" data-choice="socks" aria-pressed="false">Sokken. Het is weer zover.</button><button type="button" class="choice" data-choice="bottle" aria-pressed="false">Een fles. Dat zou nog meevallen.</button><button type="button" class="choice" data-choice="surprise" aria-pressed="false">Iets dat in een envelop paste.</button></div><p class="feedback" id="feedback" role="status" hidden></p><div id="choice-next" hidden>${button("Vertel het nu maar")}</div>`,
    5: () => inputScreen("postcode", "Een makkelijke.", "Wat is de postcode van Gent?<br>Google dichtlaten, Hans.", "Postcode", "Vier cijfers. Begint met een 9. Nu wel, hè.", "Kloppen die cijfers?", "numeric"),
    6: () => `${title("Nog drie knopen.", "Trek maar los. Het papier moet niet heel blijven.")}<div class="knots" aria-hidden="true"><span>1</span><span>2</span><span>3</span></div><p id="knot-status" class="hint" role="status">Nog 3 knopen te gaan.</p><button class="primary" type="button" data-untie>Maak een knoop los</button>`,
    7: () => `${title("Even tekenen.", "Geen cadeau zonder kleine lettertjes.")}<p class="fine-print">Ik beloof deze grap volgend jaar niet tegen Warre te gebruiken.</p><form data-kind="terms" novalidate><label class="checkbox"><input type="checkbox" name="terms" aria-describedby="error"><span>Ik ga akkoord. Voorlopig.</span></label><p id="error" class="error" role="alert" hidden></p><button class="primary" type="submit">Vooruit dan</button></form>`,
    8: () => inputScreen("ready", "Hou je agenda even vrij.", "Dit cadeau past niet in de kast.<br>Een avond op stap, zie je dat zitten?", "Typ JA om verder te gaan", "Een ja volstaat. Een speech hoeft niet.", "Ja, kom"),
    9: () => `${title("Klaar.", "Nee, grapje. Nog één knop.<br>Je mag even zuchten.")}${button("Warre, serieus?")}`,
    10: () => `${title("Oké. Nu echt.", "Je hebt genoeg moeten werken voor je cadeau.")}${button("Toon het nu maar")}`,
  };

  function updateProgress() {
    label.textContent = `Stap ${step} van ${TOTAL_STEPS}`;
    progress.setAttribute("aria-valuenow", String(step));
    progress.innerHTML = Array.from({ length: TOTAL_STEPS }, (_, index) => `<i class="${index < step ? "filled" : ""}"></i>`).join("");
  }

  function focusHeading() {
    document.querySelector("#heading").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function render() {
    selected = false;
    screen.innerHTML = screens[step]();
    screen.classList.remove("screen-enter");
    // Restart only the short, reduced-motion-aware screen transition.
    void screen.offsetWidth;
    screen.classList.add("screen-enter");
    updateProgress();
    focusHeading();
  }

  function next() {
    if (revealing) return;
    if (step === TOTAL_STEPS) {
      revealing = true;
      document.activeElement?.blur();
      app.inert = true;
      app.setAttribute("aria-hidden", "true");
      blackout.hidden = false;
      // Simulate a switched-off screen. Never request actual device controls.
      window.setTimeout(reveal, BLACKOUT_MS);
      return;
    }
    step += 1;
    render();
  }

  function reveal() {
    blackout.hidden = true;
    app.inert = false;
    app.removeAttribute("aria-hidden");
    app.classList.add("reveal");
    document.querySelector("#footnote").textContent = "De doos mag bij het oud papier.";
    screen.innerHTML = `<div class="reveal-content"><p class="reveal-kicker">Het zijn dus geen sokken.</p><h1 id="heading" tabindex="-1">Wij gaan naar de voetbal!</h1><p class="intro">Hopelijk ben je vrij op 27 december om 18u30.<br>Want jij en ik gaan naar…</p></div><div class="pitch-art"><div class="versus"><div><small>KAA</small><strong>Gent</strong></div><span class="vs">vs</span><div><small>Royal</small><strong>Antwerp FC</strong></div></div></div><div class="match-info"><div class="date-time"><span>27 december</span><span>18u30</span></div><p class="venue">Planet Group arena</p></div><div class="gift-note"><p>Twee tickets. <strong>Eentje voor jou. Eentje voor mij.</strong><br>De doos mag thuisblijven.</p><span class="signature">Fijne kerst, Hans.<br>Warre</span></div>`;
    const replay = document.createElement("button");
    replay.className = "replay";
    replay.textContent = "Nog eens uitpakken";
    replay.type = "button";
    replay.addEventListener("click", () => {
      replay.remove();
      app.classList.remove("reveal");
      document.querySelector("#footnote").textContent = "Klachten straks bij Warre.";
      step = 1;
      knots = 0;
      revealing = false;
      render();
    });
    app.append(replay);
    focusHeading();
  }

  screen.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.id === "start" || target.hasAttribute("data-next")) next();
    if (target.hasAttribute("data-choice")) {
      selected = true;
      screen.querySelectorAll("[data-choice]").forEach((choice) => choice.setAttribute("aria-pressed", String(choice === target)));
      const responses = { robot: "Dat klinkt als Hans. Goedgekeurd.", socks: "Nee. Zo makkelijk kom ik er niet vanaf.", bottle: "Geen fles. Laat die doos nu maar staan.", surprise: "Ja. Maar die grote doos was toch leuker." };
      const feedback = screen.querySelector("#feedback");
      feedback.textContent = responses[target.dataset.choice];
      feedback.hidden = false;
      screen.querySelector("#choice-next").hidden = !selected;
    }
    if (target.hasAttribute("data-untie")) {
      knots += 1;
      screen.querySelectorAll(".knots span").forEach((knot, index) => {
        if (index < knots) { knot.classList.add("untied"); knot.textContent = "✓"; }
      });
      screen.querySelector("#knot-status").textContent = knots === 3 ? "Alle knopen zijn los. Eindelijk." : `Nog ${3 - knots} ${knots === 2 ? "knoop" : "knopen"} te gaan.`;
      if (knots === 3) { target.removeAttribute("data-untie"); target.setAttribute("data-next", ""); target.textContent = "Verder met uitpakken"; }
    }
  });

  screen.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    const kind = form.dataset.kind;
    const input = form.elements.namedItem(kind === "terms" ? "terms" : "answer");
    const valid = kind === "terms" ? input.checked : validateAnswer(kind, input.value);
    if (valid) { next(); return; }
    const messages = { name: "Dit is voor Hans. Probeer eens met Hans.", postcode: "9000, Hans. Ik zal het deze keer voorzeggen.", ready: "Gewoon JA typen. Meer moet dat niet zijn.", terms: "Eerst dat vakje aanvinken. Daarna mag je liegen." };
    const error = form.querySelector("#error");
    error.textContent = messages[kind];
    error.hidden = false;
    input.setAttribute("aria-invalid", "true");
    input.focus();
  });

  screen.addEventListener("input", (event) => {
    event.target.removeAttribute("aria-invalid");
    const error = screen.querySelector("#error");
    if (error) error.hidden = true;
  });
  updateProgress();
}
