let display = document.getElementById("display");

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

function smazatVse() {


    display.innerHTML = "";
    nulaVzakladu();
}

function invertovatZnaminko() {


    display.innerHTML = display.innerHTML * -1;
}

function plus() {

   

}

function mocnina() {
    

    display.innerHTML = display.innerHTML * display.innerHTML;
}

function prevracenaHodnota() {
    display.innerHTML = display.innerHTML ** -1;
}

function smazatPredchozi() {
    display.innerHTML -= display.innerHTML.slice(-1);
}