import render from "./widok.js";
import {stan} from "./stan.js";
// ===== ZOSTAJE W main.js =====
const odwroc =
    document.querySelector('#odwroc');
odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
});
render()