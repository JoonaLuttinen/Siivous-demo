# SiivousDemo – työnjohdon hallintatyökalu

## Sovelluksen tarkoitus

Sovelluksen tarkoituksena on helpottaa siivousyrityksen työnjohdon päivittäistä työtä ja työntekijöiden hallinnointia eri työkohteiden välillä. Siivousyrityksillä voi olla useita samanaikaisesti siivottavia kohteita, jolloin työntekijöiden sijoittelun ja töiden etenemisen seuraaminen voi olla työlästä.

Sovellus tarjoaa työnjohdolle yhdellä vilkaisulla selkeän kokonaiskuvan siitä, ketkä työntekijät työskentelevät missäkin kohteessa, missä vaiheessa kohteiden siivous on, minkä kokoisia kohteet ovat ja ketkä työntekijät ovat vapaana. Tavoitteena on helpottaa työnjohdon päätöksentekoa sekä vähentää eri työkohteiden ja työntekijöiden hallinnointiin kuluvaa aikaa.

Käyttöliittymä on suunniteltu siten, että mahdollisimman suuri osa olennaisesta tiedosta on nähtävissä yhdellä sivulla ilman tarpeetonta vierittämistä tai siirtymistä eri näkymien välillä.

## Sovelluksen toiminnallisuudet

- Aktiivisten ja tulevien työkohteiden tarkastelu. Aktiiviset kohteet näytetään aina ensimmäisenä.
- Työkohteiden koon ja aktiivisten kohteiden etenemisvaiheen tarkastelu.
- Työntekijöiden ja heidän nykyisten työkohteidensa tarkastelu.
- Vapaiden työntekijöiden lisääminen työkohteisiin ja työntekijöiden poistaminen työkohteista.
- Työntekijän siirtäminen toiseen kohteeseen poistamalla hänet ensin nykyisestä kohteesta ja lisäämällä hänet uuteen kohteeseen.
- Yhteenvetotietojen ja työntekijälistojen automaattinen päivittyminen muutosten yhteydessä.
- Päällekkäisten työntekijäkiinnitysten estäminen sekä tyhjän työntekijävalinnan vahvistamisen estäminen.

Työkohteiden koko ilmaistaan luokilla pieni, keskikokoinen ja suuri. Demossa ei määritellä luokille tarkkoja pinta-alarajoja, sillä yritys voi määritellä ne oman toimintansa perusteella. Työkohteiden aikataulut on rajattu tämän version ulkopuolelle.

## Tekninen toteutus

Sovellus on toteutettu selainpohjaisena frontend-demona seuraavilla teknologioilla:

- React – käyttöliittymä ja sovelluksen tilanhallinta
- JavaScript ja JSX – sovelluslogiikka ja käyttöliittymäkomponentit
- CSS – käyttöliittymän ulkoasu ja asettelu
- Vite – kehitysympäristö ja tuotantoversion rakentaminen
- Git – versionhallinta

Toteutus on rajattu tarkoituksellisesti frontendiin, jotta käytettävissä olevassa ajassa voitiin toteuttaa toimiva ja testattava työntekijöiden hallinnan työnkulku. Sovellus ei tarvitse taustapalvelinta tai erillistä tietokantaa.

## Sovelluksen käynnistäminen paikallisesti

### Vaatimukset

- Git
- Projektin Vite-version kanssa yhteensopiva Node.js-versio ja npm
- Selain

### Asennus ja käynnistäminen

1. Kloonaa Git-repositorio:

   ```bash
   git clone <repositorion-URL>
   ```

2. Siirry projektihakemistoon:

   ```bash
   cd ./Front-end
   ```

   Jos Vite-projekti sijaitsee repositorion alihakemistossa, siirry vielä kyseiseen hakemistoon. Suorita seuraavat komennot siinä hakemistossa, jossa projektin `package.json` sijaitsee.

3. Asenna projektin riippuvuudet:

   ```bash
   npm ci
   ```

4. Käynnistä kehityspalvelin:

   ```bash
   npm run dev
   ```

5. Avaa terminaalissa näkyvä osoite selaimessa. Oletusarvoisesti osoite on `http://localhost:5173/`.

Kehityspalvelimen voi pysäyttää terminaalissa näppäinyhdistelmällä `Ctrl + C`.

## Testaus

Sovellusta on testattu kehityksen aikana manuaalisesti selaimessa. Kehitys toteutettiin vaiheittain siten, että uusia toiminnallisuuksia testattiin ennen seuraavaan kehitysvaiheeseen siirtymistä. JavaScript- ja React-virheiden selvittämisessä hyödynnettiin selaimen kehittäjätyökaluja ja konsolia.

Kehityksen aikana testattiin erityisesti työntekijöiden lisäämistä ja poistamista, sovelluksen tilan päivittymistä sekä päällekkäisten kiinnitysten ja tyhjän työntekijävalinnan estämistä. Tuotantoversion rakentaminen onnistui. Automaattisia testejä ei toteutettu tässä demoversiossa.

### Demon testaaminen

Alla on keskeisiä testitapauksia, joilla demon toiminnan voi tarkistaa.

| Testitapaus | Odotettu tulos |
| --- | --- |
| Vapaan työntekijän lisääminen työkohteeseen | Työntekijä näkyy kohteessa ja siirtyy työntekijälistalla Vapaana-ryhmästä Varattu-ryhmään. |
| Työntekijän poistaminen työkohteesta | Työntekijä poistuu kohteesta ja palautuu vapaiden työntekijöiden listalle. |
| Työntekijän siirtäminen toiseen kohteeseen | Työntekijä voidaan poistaa nykyisestä kohteesta ja lisätä toiseen kohteeseen. |
| Yhteenvetotietojen päivittyminen | Vapaiden työntekijöiden määrä päivittyy lisäämisen ja poistamisen yhteydessä. |
| Päällekkäinen työntekijäkiinnitys | Jos sama vapaa työntekijä valitaan kahdessa avoimessa valikossa ennen ensimmäisen valinnan vahvistamista, toista kiinnitystä ei hyväksytä. |
| Tyhjä työntekijävalinta | Vahvistuspainike ei ole käytettävissä ennen työntekijän valitsemista. |
| Sivun päivittäminen | Sovellus palautuu alkuperäiseen esimerkkidataansa. |

## Jatkokehityskohteet ja nykyiset rajoitteet

- **Uusien työkohteiden lisääminen:** käyttöliittymässä oleva Uusi työkohde -painike ei ole vielä toiminnallinen.
- **Työkohteiden tietojen muokkaaminen:** mahdollisuus muuttaa esimerkiksi kohteen nimeä, kokoa, tilaa ja etenemisvaihetta käyttöliittymästä.
- **Työntekijöiden siirtäminen suoraan kohteesta toiseen:** nykyisessä versiossa työntekijä täytyy ensin poistaa nykyisestä kohteesta. Jatkossa työntekijän lisääminen toiseen kohteeseen voisi samalla poistaa hänet aiemmasta kohteesta, mikä vähentäisi työnjohdolta vaadittavien toimenpiteiden määrää.
- **Nykyisen työkohteen näyttäminen siirron yhteydessä:** työnjohto näkisi työntekijää valitessaan, missä kohteessa hän parhaillaan työskentelee.
- **Työntekijöiden saatavuustietojen laajentaminen:** nykyisin saatavuus määräytyy ainoastaan työkohteisiin tehtyjen kiinnitysten perusteella. Jatkossa voitaisiin huomioida esimerkiksi sairauslomat, perhevapaat ja muut poissaolot sekä ryhmitellä työntekijät näiden tietojen perusteella.
- **Taustapalvelin ja tietokanta:** sovelluksen muutokset säilyvät ainoastaan selaimen muistissa käyttöistunnon ajan. Sivun päivittäminen palauttaa alkuperäisen esimerkkidatan. Jatkossa tietokanta mahdollistaisi pysyvän tallennuksen ja yhteisten tietojen hallinnan useamman käyttäjän välillä.
- **Työkohteiden filtteröinti:** työkohteita olisi mahdollista filtteröidä esimerkiksi koon, statukse ja työntekijöiden määrän mukaan.

