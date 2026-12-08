const stan = {
    elementy: [
        { nazwa: 'Catan', gracze: 4, wypozyczenia: 12 },
        { nazwa: 'Dixit', gracze: 6, wypozyczenia: 7 },
        { nazwa: 'Azul', gracze: 4, wypozyczenia: 15 },
        { nazwa: 'Carcassonne', gracze: 5, wypozyczenia: 9 },
        { nazwa: 'Splendor', gracze: 4, wypozyczenia: 4 },
        { nazwa: 'Codenames', gracze: 8, wypozyczenia: 11 },
        { nazwa: 'Wsiąść do pociągu', gracze: 5, wypozyczenia: 6 },
        { nazwa: 'Patchwork', gracze: 2, wypozyczenia: 3 }
    ],
    odwrocone: false
};

const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');
// ↓ Twój kod: kroki 1–5 ze slajdu „LISTA i FORMULARZ”
const button_reverse = document.querySelector('#odwroc');
const form = document.querySelector("#formularz");
const error = document.querySelector("#blad");
const MIN_ZNAKOW = 3;
const MAX_GRACZY = 8;


function render(){
    lista.replaceChildren();
    const kopia =  [...stan.elementy];
    kopia.sort((a, b) => b.wypozyczenia - a.wypozyczenia);

    if (stan.odwrocone){
        kopia.reverse();
    }

    for (const el of kopia){
        const li = document.createElement('li');
        const name = document.createElement('strong');
        const info = document.createElement('span');
        info.className = "meta";

        name.textContent = el.nazwa + ': ';
        info.textContent = `${el.gracze} graczy i ${el.wypozyczenia} wypożyczeń`;

        li.append(name, info);
        lista.append(li);
    }
    licznik.textContent = `Elementów: ${kopia.length}`;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('nazwa').trim();
    const count = Number(fd.get('gracze')); // tekst → liczba
    if (name.length < MIN_ZNAKOW){
        error.textContent = 'Nazwa musi mieć min. trzy znaki!';
        return;
    }
    if (!Number.isInteger(count) || count < 1 || count > MAX_GRACZY){
        error.textContent = `Podaj licze całkowitą od 1 do ${MAX_GRACZY}!`;
        return;
    }
    stan.elementy.push({nazwa: name, gracze: count, wypozyczenia: 0});
    error.textContent = '';
    form.reset();
    form.elements.nazwa.focus();
    render();

});

button_reverse.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
})

render();