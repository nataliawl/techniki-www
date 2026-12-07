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
// ↓ Twój kod: kroki 1–5 ze slajdu „LISTA”
const button_reverse = document.querySelector('#odwroc');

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

button_reverse.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
})

render();