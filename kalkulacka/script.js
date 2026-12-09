let display = document.getElementById("display");
let predchoziCislo = "";
let aktualniOperator = '';

function nulaVzakladu() {
    if (display.innerHTML == "") {
        display.innerHTML = "0";
    }
}

function napsatCislo(tlacitko) {

    let cisloNaTlacitku = tlacitko.innerHTML;

    if (display.innerHTML == "0") {
        display.innerHTML = cisloNaTlacitku;
    }
    else {
        display.innerHTML += cisloNaTlacitku;
    
    }
    return cisloNaTlacitku;
}

/// MAZANI

// CE
function smazatVse() {
    display.innerHTML = "";
    nulaVzakladu();
}

// DEL
function smazatPredchozi() {
    display.innerHTML = display.innerHTML.slice(0, -1);
}

// C
function smazatKompletVse() {
    display.innerHTML = "";
    predchoziCislo = "";
    aktualniOperator = '';
    nulaVzakladu();
}


/// JEDNODUCHE FUNKCE - PRACUJICI S JEDNIM CISLEM
function jednoduchaOperace(nazev_operace) {
    let vysledek = 0;
    switch (nazev_operace) {
        case "obracena_hodnota":
            vysledek = display.innerHTML ** -1;
            break;
        case "druha_mocnina":
            vysledek = display.innerHTML * display.innerHTML;
            break;
        case "druha_odmocnina":
            vysledek = display.innerHTML ** 0.5;
            break;
        case "invertovat_znaminko":
            vysledek = display.innerHTML * -1;
            break;
        default:
            return;
    }
    display.innerHTML = Number(vysledek.toFixed(8));
}

// destina carka
function desetinnaCarka() {
    for (let i = 0; i < display.innerHTML.length; i++) {
        if (display.innerHTML[i] == ".") {
            return;
        }
    }
    display.innerHTML += ".";
}


/// SLOZITE FUNKCE - PRACUJI S PREDCHOZIM CISLEM
function slozitaOperace(znamenko) {

    aktualniOperator = znamenko;
    predchoziCislo = display.innerHTML;

    display.innerHTML = "";


}
// % 
function procento() {
    let prvniCislo = Number(predchoziCislo);
    let aktualniCislo = Number(display.innerHTML);
    let vysledek = 0;

    if (aktualniOperator === '+' || aktualniOperator === '-') {
        vysledek = prvniCislo * (aktualniCislo / 100);
    } else if (aktualniOperator === '*' || aktualniOperator === '/') {
        vysledek = aktualniCislo / 100;
    }

    display.innerHTML = Number(vysledek.toFixed(8));
}


/// ROVNA SE
function rovnaSe() {
    let prvniCislo = Number(predchoziCislo);
    let druheCislo = Number(display.innerHTML);
    let vysledek = 0;
    switch (aktualniOperator) {
        case '+':
            vysledek = (prvniCislo + druheCislo);
            break;

        case '-':
            vysledek = (prvniCislo - druheCislo);
            break;

        case '*':
            vysledek = (prvniCislo * druheCislo);
            break;
        case '/':
            vysledek = (prvniCislo / druheCislo);
            break;
        default:
            return;

    }
    display.innerHTML = Number(vysledek.toFixed(8));
    aktualniOperator = '';
}