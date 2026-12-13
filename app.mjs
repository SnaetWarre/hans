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
    return `${title(heading, description)}<form data-kind="${kind}" novalidate><label for="answer">${field}</label><input id="answer" name="answer" type="text" inputmode="${inputMode}" ${kind === "postcode" ? 'maxlength="4" pattern="[0-9]{4}"' : 'maxlength="40"'} autocomplete="off" autocapitalize="${kind === "postcode" ? "off" : "words"}" spellcheck="false" enterkeyhint="go" aria-describedby="hint error"><p id="hint" class="hint">${hint}</p><p id="error" class="error" role="alert" hidden></p><button class="primary" type="submit">${submit}</button></form>`;
  }

  const screens = {
    1: () => `${title("Zo. Daar ben je eindelijk.", "Een grote doos. Een kleine QR-code.<br>Je dacht toch niet dat je er al was?")}${button("Pak mijn cadeau uit")}`,
    2: () => inputScreen("name", "Voor wie is dit pakje?", "Even checken of de juiste mens al dat inpakpapier heeft opgeruimd.", "Je voornaam", "Tip: het staat bovenaan deze pagina.", "Dat ben ik"),
    3: () => `${title("Ben jij een robot?", "De Kerstman moet het vragen. Nieuwe procedure.")}<div class="choices"><button type="button" class="choice" data-choice="robot" aria-pressed="false">Nee, gewoon Hans</button><button type="button" class="choice" data-choice="robot" aria-pressed="false">Alleen vóór mijn eerste koffie</button></div><p class="feedback" id="feedback" role="status" hidden></p><div id="choice-next" hidden>${button("Controle geslaagd")}</div>`,
    4: () => `${title("Wat zou erin zitten?", "Je mag één keer gokken. De Kerstman geeft geen geld terug.")}<div class="choices"><button type="button" class="choice" data-choice="socks" aria-pressed="false">Weer een paar sokken</button><button type="button" class="choice" data-choice="mug" aria-pressed="false">Een mok met mijn naam</button><button type="button" class="choice" data-choice="surprise" aria-pressed="false">Iets waar deze doos te groot voor is</button></div><p class="feedback" id="feedback" role="status" hidden></p><div id="choice-next" hidden>${button("Ik ben benieuwd")}</div>`,
    5: () => inputScreen("postcode", "Een kleine omweg.", "We moeten weten of je de weg kent. Wat is de postcode van Gent?", "Postcode", "Vier cijfers. De stad met de drie torens.", "Controleer mijn antwoord", "numeric"),
    6: () => `${title("Verdorie. Nog drie knopen.", "Iemand heeft iets te enthousiast ingepakt. Tik ze één voor één los.")}<div class="knots" aria-hidden="true"><span>1</span><span>2</span><span>3</span></div><p id="knot-status" class="hint" role="status">Nog 3 knopen te gaan.</p><button class="primary" type="button" data-untie>Maak een knoop los</button>`,
    7: () => `${title("De kleine lettertjes.", "Een cadeau van Warre komt uiteraard met voorwaarden.")}<p class="fine-print">Artikel 1. De ontvanger belooft niet te zagen over het aantal stappen dat nodig was om dit cadeau te openen.</p><form data-kind="terms" novalidate><label class="checkbox"><input type="checkbox" name="terms" aria-describedby="error"><span>Ik ga akkoord. Maar ik ga er waarschijnlijk toch iets van zeggen.</span></label><p id="error" class="error" role="alert" hidden></p><button class="primary" type="submit">Akkoord, vooruit dan</button></form>`,
    8: () => inputScreen("ready", "Zin in een avondje weg?", "Geen sokken. Geen mok. Wel samen iets beleven. Klinkt dat goed?", "Typ JA als je erbij bent", "Twee letters. Je kunt dit, Hans.", "Absoluut"),
    9: () => `${title("Dit is de laatste stap.", "Beloofd.<br><br>Alhoewel. Er is misschien nog één knop.")}${button("Dat meen je niet")}`,
    10: () => `${title("Oké Hans. Het is zover.", "Genoeg geduld gehad. Genoeg knoppen ingedrukt.<br><br>Nu mag het licht even uit.")}${button("Onthul mijn cadeau")}`,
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
    document.querySelector("#footnote").textContent = "Fijne kerst, Hans. Dit wordt er eentje om te onthouden.";
    screen.innerHTML = `<div class="reveal-content"><p class="reveal-kicker">Verrassing, Hans.</p><h1 id="heading" tabindex="-1">Wij gaan naar de voetbal!</h1><p class="intro">Hopelijk ben je vrij op 27 december om 18u30, want jij en ik gaan naar…</p></div><div class="pitch-art"><div class="versus"><div><small>KAA</small><strong>Gent</strong></div><span class="vs">vs</span><div><small>Royal</small><strong>Antwerp FC</strong></div></div></div><div class="match-info"><div class="date-time"><span>27 december</span><span>18u30</span></div><p class="venue">Planet Group arena</p></div><div class="gift-note"><p>Twee tickets. <strong>Jij en ik.</strong><br>Een avond samen op de tribune.</p><span class="signature">Fijne kerst!<br>Van Warre, met liefde (en veel te veel knoppen).</span></div>`;
    const replay = document.createElement("button");
    replay.className = "replay";
    replay.textContent = "Nog eens uitpakken";
    replay.type = "button";
    replay.addEventListener("click", () => {
      replay.remove();
      app.classList.remove("reveal");
      document.querySelector("#footnote").textContent = "Een kerstcadeau met onnodig veel stappen.";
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
      const responses = { robot: "Klinkt menselijk genoeg. Je mag door.", socks: "Gelukkig niet. Je voeten moeten nog even wachten.", mug: "Nee. Je hebt al een naam, daar hoeft geen mok bij.", surprise: "Dat is… verdacht goed geraden." };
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
    const messages = { name: "Dit pakje is voor Hans. Vul Hans in om verder te gaan.", postcode: "Bijna! De postcode van Gent is 9000. Probeer die eens.", ready: "Typ JA om verder te gaan. Hoofdletters mogen, maar moeten niet.", terms: "Vink het vakje aan. De Kerstman houdt van papierwerk." };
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
