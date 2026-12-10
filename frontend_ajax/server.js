// balicek s databazi
const jsondb = require('simple-json-db');
const db = new jsondb('./data/maily.json');

// inicializace databaze mailu prazdnym seznamem
if(!db.has('maily')) {
    db.set('maily', []);
    db.sync();
}

// balicek s aplikaci
const express = require('express');
const app = express();
const port = 8000;

// hostovani klientske casti aplikace
app.use(express.static('public'));
// DULEZITE - povoleny prijem JSON dat
app.use(express.json());

// koncovy bod, na ktery se klient odvolava ve fetch()
app.post('/subscribe', (req, res) => {
    // vyzvedneme data z requestu
    const nova_adresa = req.body.adresa;

    // ulozime si nova data do uloziste
    let adresy = db.get('maily'); // nacteme aktualni maily

    // pridavame, jen pokud je adresa nova
    if(!adresy.includes(nova_adresa)) {
        adresy.push(nova_adresa); // pridame novy mail
        db.set('maily', adresy); // ulozime zpet do souboru
        db.sync(); // synchronizace s diskem
    }

    // odeslani odpovedi zpet klientovi
    res.json(adresy);
});

// spusteni aplikace
app.listen(port, () => {
  console.log(`Server běží na http://localhost:${port}`);
});