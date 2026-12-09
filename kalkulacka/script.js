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

// 1/x 
function prevracenaHodnota() {
    display.innerHTML = display.innerHTML ** -1;
}

// x^2
function mocnina() {
    display.innerHTML = display.innerHTML * display.innerHTML;
}

// sqrt(x)
function odmocnina() {
    display.innerHTML = display.innerHTML ** 0.5;
}


/// SLOZITE FUNKCE - PRACUJI S PREDCHOZIM CISLEM

// %

//plus
function slozitaOperace(znamenko) {

    aktualniOperator = znamenko;
    predchoziCislo = display.innerHTML;

    display.innerHTML = "";


}


/// ROVNA SE
function rovnaSe() {
    switch (aktualniOperator) {
        case '+':
            display.innerHTML = Number(predchoziCislo) + Number(display.innerHTML);
            break;

        case '-':
            display.innerHTML = Number(predchoziCislo) - Number(display.innerHTML);
            break;

        case '*':
            display.innerHTML = Number(predchoziCislo) * Number(display.innerHTML);
            break;
        case '/':
            display.innerHTML = Number(predchoziCislo) / Number(display.innerHTML);
            break;

        case '%':
            display.innerHTML = (Number(predchoziCislo) / 100) * Number(display.innerHTML);
            break;

    }
    aktualniOperator = '';
}





function invertovatZnaminko() {
    display.innerHTML = display.innerHTML * -1;
}


function plus() {
   predchoziCislo = display.innerHTML;

   nulaVzakladu();


}







