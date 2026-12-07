const KROK = 5;
const MAX = KROK * 10;
// stan — jedyne źródło prawdy
const stan = { licznik: 0 };
const wartosc =
    document.querySelector('#wartosc');
// ↓ Twój kod: kroki 1–5 ze slajdu
// „LICZNIK” (następny slajd)

const button_plus = document.querySelector('#plus');
const button_minus = document.querySelector('#minus');
const button_zero = document.querySelector('#zeruj');
const akapit_info = document.querySelector('#info');

function render(){
    if (stan.licznik === MAX){
        button_plus.disabled = true;
        button_minus.disabled = false;
    }
    else if (stan.licznik === 0){
        button_minus.disabled = true;
        button_plus.disabled = false;
    }
    else{
        button_plus.disabled = false;
        button_minus.disabled = false;
    }
    wartosc.textContent = stan.licznik;
    wartosc.classList.toggle('max', stan.licznik === MAX);
    akapit_info.textContent = "Krok: " + KROK + ", maksimum: " + MAX;
}

button_minus.addEventListener('click', () => {
    stan.licznik = Math.max(stan.licznik - KROK, 0);
    render();
})

button_plus.addEventListener('click', () => {
    stan.licznik = Math.min(stan.licznik + KROK, MAX);
    render();
})

button_zero.addEventListener('click', () => {
    stan.licznik = 0;
    render();
})

render();