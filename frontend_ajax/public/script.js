function klik() {
    let adresa = document.getElementById('mail').value;

    fetch('/subscribe', {
        method: 'POST', 
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
            adresa,
        })
    })
    .then(odpoved => odpoved.json()) // prijem JSON dat
    // nyni mame data prijata a "vybalena" z JSON do objektu
    .then(obsah => {
        let kod = '<ul>';
        for (let i = 0; i < obsah.length; i++) {
            kod += `<li>${obsah[i]}</li>`;
        }
        kod += '</ul>';
        document.getElementById('vysledky').innerHTML = kod;
    });
}