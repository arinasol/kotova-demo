# Kotova Planner

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white)
![Status](https://img.shields.io/badge/Status-Demo-blue)

Pieni React-sovellus siivousyrityksen työvuorojen suunnitteluun. Toteutettu Kotova:n Software Developer Trainee-ennakkotehtävää varten.

**Demo:** https://kotova-demo-omega.vercel.app/

## Mitä sovelluksella voi tehdä?

- Tarkastella työntekijöiden vuoroja viikkokalenterissa.
- Luoda uuden siivousvuoron asiakastietoineen.
- Jättää vuoron avoimeksi ja antaa sen työntekijälle myöhemmin.
- Hakea, suodattaa ja järjestää avoimia vuoroja.
- Avata vuoron tarkemmat tiedot ja poistaa työntekijän vuorosta.
- Estää päällekkäiset vuorot samalle työntekijälle.

Vuorot tallennetaan selaimen localStorageen, joten ne säilyvät myös sivun päivityksen jälkeen.

## Kokeile demoa

1. Luo uusi vuoro **Avoimet vuorot** -välilehdellä.
2. Siirry kalenteriin ja lisää vuoro työntekijälle.
3. Kokeile lisätä samalle työntekijälle toinen vuoro samaan aikaan. Sovellus estää päällekkäisen varauksen.

Demossa käytetään vain kuvitteellisia asiakas- ja työntekijätietoja.

## Kuvakaappaukset

### Kalenterinäkymä

![Kalenterinäkymä](./kalenteri.png)
### Uuden vuoron lisääminen

![Uuden vuoron lisääminen](./lisaa_vuoro.png)

## Käynnistäminen

```bash
npm install
npm run dev
```

Testit:

```bash
npm run test -- --run
```

## Rajoitukset

Sovellus toimii vain selaimessa. Siinä ei ole backendia, tietokantaa tai kirjautumista. Tiedot tallennetaan paikallisesti, eivätkä ne siirry käyttäjien välillä.