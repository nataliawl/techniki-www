//opis tekstowy dla czytników ekranu!

function wykres(p) {
    let kontener;
    let font_size;
    let button;
    let canva;
    let dane;
    let property_names;
    let numbers;
    let cur_idx = 0;
    let canva_titles = ["Liczby graczy na Steam", "Liczby graczy jednocześnie",
        "Liczby widzów na Twitch", "Liczby recenzji na Steam"]

    function get_numbers(numbers){
        return numbers[property_names[cur_idx]];
    }

    function change_parameter(){
        if (cur_idx === property_names.length - 1){
            cur_idx = 0;
        }
        else{
            cur_idx++;
        }
    }

    function dec_sort(a, b){
        return b - a;
    }

    function find_game_by_value(value){
        for (let dana of dane){
            if (dana[property_names[cur_idx]] === value){
                return dana;
            }
        }
    }

    p.setup = async function () {
        kontener = document.getElementById('wykres');
        canva = p.createCanvas(kontener.clientWidth - 25, p.constrain((kontener.clientWidth - 25) * 0.45, 200, 600));

        dane = await p.loadJSON('https://nataliawl.github.io/techniki-www/projekt/json/dane.json')

        font_size = p.constrain(p.width * 0.015, 8, 20);
        p.textFont("Verdana");

        property_names= Object.keys(dane[0]);
        property_names.shift();

        button = p.createButton('Zmień dane');
        button.class("canva_button");
        button.mousePressed(change_parameter);

    };

    p.draw = function () {
        p.background(252, 238, 238);
        let szer = p.width / dane.length;
        let cur_value;

        numbers = dane.map(get_numbers);
        numbers.sort(dec_sort);

        button.position(canva.position().x + p.width - (szer - 10) * 2.2 - 40, canva.position().y + 50);
        button.size(p.constrain((szer - 10) * 2.2, 80, 500), p.constrain(szer / 2, 40, 65));

        p.textSize(font_size * 1.5);
        p.fill(86, 16, 16);
        p.textStyle(p.BOLD);
        p.textAlign(p.CENTER, p.BASELINE);
        p.text(canva_titles[cur_idx], p.width/2, 40)

        p.textSize(font_size);
        p.textStyle(p.NORMAL);
        p.textAlign(p.CENTER, p.BOTTOM);

        for (let i = 0; i < dane.length; i++) {
            let h = p.map(numbers[i], 0, p.max(numbers), 0, p.height - 40);
            let x = i * szer + 5;
            let y = p.height - h;

            if(p.mouseX >= x && p.mouseX <= x + szer - 10 &&
                p.mouseY >= y && p.mouseY <= p.height){
                p.fill(223, 83, 83);
                cur_value = numbers[i].toLocaleString();
            }
            else {
                p.fill(172, 32, 32);
            }

            p.stroke(28, 5, 5);
            p.rect(x, y, szer - 10, h, 2, 2, 0, 0);

            p.fill(28, 5, 5);
            p.noStroke();
            p.text(find_game_by_value(numbers[i]).game_name, x , y - 8, szer - 10);
        }

        if (cur_value) {
            let value_x = p.constrain(p.mouseX - (p.textWidth(cur_value) + 15)/ 2, 5,
                p.width - p.textWidth(cur_value) - 15);
            let value_y = p.constrain(p.mouseY - font_size - 10, 5, p.height - font_size - 10);

            p.fill(172, 32, 32);
            p.stroke(252, 238, 238);
            p.rect(value_x, value_y, p.textWidth(cur_value) + 15, font_size + 10, 4);

            p.fill(252, 238, 238);
            p.textAlign(p.CENTER, p.CENTER);
            p.text(cur_value, value_x + (p.textWidth(cur_value) + 15) / 2, value_y + (font_size + 10) / 2);
        }
    };

    p.windowResized = function () {
        p.resizeCanvas(kontener.clientWidth - 25, p.constrain((kontener.clientWidth - 25) * 0.45, 200, 650));
        font_size = p.constrain(p.width * 0.015, 8, 20);
    };

}
new p5(wykres, 'wykres');
