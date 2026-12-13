# Hans-cadeau

Een opzettelijk simpele, lompe en lichtjes spammy Nederlandse cadeausite.
Gewoon statische HTML, CSS en JavaScript. Geen build, geen dependencies, geen
accounts, geen analytics en niets wordt opgeslagen.

## Lokaal starten

Python 3 serveert de site en Node.js 20+ voert de tests uit.

```sh
npm start
npm test
```

Open http://localhost:4173. De flow is bewust kort: een paar overduidelijke
knoppen, een irritante valse spamcontrole, een nepdownload, één reclameblok en
daarna de eigenlijke onthulling.

## Publiceren

GitHub Pages serveert de bestanden in de root rechtstreeks vanuit `main` /
`(root)` met “Deploy from a branch” als bron. Een merge naar `main` publiceert
de pagina. `.nojekyll` slaat Jekyll-verwerking over.

De titel en linkpreview vermelden de voetbalmatch niet, zodat QR-code en doos
hun verrassing behouden. De pagina vraagt zoekmachines om ze niet te indexeren;
de bron zelf is wel publiek.

## Telefooncontrole

Probeer de volledige flow op een smalle telefoonbreedte. Controleer de knoppen,
de verkeerde “nee”-knop, de nepdownload, het reclamescherm, de onthulling en
de resetknop. De meeste flitsanimaties stoppen bij reduced-motion-instellingen.
