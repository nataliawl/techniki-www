//wizualizacja danych !
//dane z tablicy obiektów z pliku json! - zrobione, js poprawnie odczytuje dane z pliku!
//tryb instancji, osadzony w stronie z M1 - dodane do widoku głównego (pod kanban) i js napisany w trybie instancji
//reakcja na rozmiar okna - działa, dostosować aby rozmiar był spójny!
//reakcja na interakcje - zrobione!
//Spojne wizualnie - in progress

let property_names = [];
let cur_name;
let cur_idx = 0;
let canva_titles = ["Liczby graczy na Steam", "Liczby graczy jednocześnie",
    "Liczby widzów na Twitch", "Liczby recenzji na Steam"]
let cur_title;

function szkic(p) {
    let kontener;
    let dane = [];
    let font_size = 14;
    let button;
    let canva;

    p.setup = async function () {
        kontener = document.getElementById('wykres');
        canva = p.createCanvas(kontener.clientWidth - 25, p.constrain((kontener.clientWidth - 25) * 0.45, 300, 650));

        dane = await p.loadJSON('https://nataliawl.github.io/techniki-www/projekt/json/dane.json')

        font_size = p.constrain(p.width * 0.015, 8, 20);
        p.textFont("Verdana");

        property_names = Object.keys(dane[0]);
        property_names.shift();
        cur_name = property_names[cur_idx];
        cur_title = canva_titles[cur_idx];

        button = p.createButton('Zmień dane');
        button.class("canva_button");
        button.mousePressed(change_parameter);

    };

    p.draw = function () {
        p.background(252, 238, 238);
        let szer = p.width / dane.length;
        let szer_col = szer - 10;

        let numbers = dane.map(el => Number(el[cur_name]));
        numbers.sort(function(a, b){return b - a});

        let button_w = szer_col * 2.2;
        let button_h = p.constrain(szer / 2, 40, 65);
        let button_x = p.width - button_w - 40;
        let button_y = 40;
        let canva_position = canva.position();
        button.position(canva_position.x + button_x, canva_position.y + button_y + 10);
        button.size(p.constrain(button_w, 80, 500), button_h);

        p.textSize(font_size * 1.5);
        p.fill(86, 16, 16);
        p.textStyle(p.BOLD);
        p.textAlign(p.CENTER, p.BASELINE);
        p.text(cur_title, p.width/2, button_y)

        p.textSize(font_size);
        p.textStyle(p.NORMAL);
        p.textAlign(p.CENTER, p.BOTTOM);

        let bar_value = null;

        for (let i = 0; i < dane.length; i++) {
            let h = p.map(numbers[i], 0, p.max(numbers), 0, p.height - 40);
            let x = i * szer + 5;
            let y = p.height - h;

            let mouse_hover = p.mouseX >= x && p.mouseX <= x + szer_col &&
                p.mouseY >= y && p.mouseY <= p.height;

            if(mouse_hover){
                p.fill(223, 83, 83);
                bar_value = {
                    value: numbers[i],
                    x: x + szer_col / 2,
                    y: y
                };
            }
            else {
                p.fill(172, 32, 32);
            }

            p.stroke(28, 5, 5);
            p.rect(x, y, szer_col, h, 2, 2, 0, 0);

            p.fill(28, 5, 5);
            let find_game = dane.find(el => el[cur_name] === numbers[i]);
            p.noStroke();
            p.text(find_game.game_name, x , y - 8, szer_col);
        }

        if (bar_value) {
            let text_value = bar_value.value.toLocaleString('pl-PL');
            let value_w = p.textWidth(text_value) + 16;
            let value_h = font_size + 10;
            let value_x = p.constrain(p.mouseX - value_w / 2, 5, p.width - value_w - 5);
            let value_y = p.constrain(p.mouseY - value_h- 12, 5, p.height - value_h - 5);

            p.fill(172, 32, 32);
            p.stroke(252, 238, 238);
            p.rect(value_x, value_y, value_w, value_h, 4);

            p.fill(252, 238, 238);
            p.textAlign(p.CENTER, p.CENTER);
            p.text(text_value, value_x+ value_w / 2, value_y + value_h / 2);
        }
    };

    p.windowResized = function () {
        p.resizeCanvas(kontener.clientWidth - 25, p.constrain((kontener.clientWidth - 25) * 0.45, 300, 650));
        font_size = p.constrain(p.width * 0.015, 8, 20);

    };

    function change_parameter(){
        if (cur_idx === property_names.length - 1){
            cur_idx = 0;
        }
        else{
            cur_idx++;
        }
        cur_name = property_names[cur_idx];
        cur_title = canva_titles[cur_idx];
    }
}
new p5(szkic, 'wykres');
