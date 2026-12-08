import render from "./widok.js";
import {stan} from "./stan.js";
import {pobierzDane} from "./api.js";
import {czekaj} from "./pomoc.js";
// ===== ZOSTAJE W main.js =====
const OPOZNIENIE = 1000;
const odwroc =
    document.querySelector('#odwroc');
const zrodlo = document.querySelector('#zrodlo');
const ponow = document.querySelector('#ponow');

odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
});

ponow.addEventListener('click', () => {
    wczytaj();
});

zrodlo.addEventListener('change',() => {
    stan.adres = zrodlo.value;
    wczytaj();
})

async function wczytaj() {
    stan.status = 'ladowanie';
    render(); // 1 widać, że coś się dzieje
    try {
        await czekaj(OPOZNIENIE);
        stan.ksiazki = await pobierzDane(stan.adres);
        stan.status = 'gotowe'; // 2a sukces
    } catch (err) {
        stan.status = 'blad'; // 2b porażka
        stan.blad = err.message;
    }
    render(); // 3 jeden render na koniec
}

wczytaj();

