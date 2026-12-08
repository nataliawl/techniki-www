# Natalia Włódyka - Odpowiedzi

## Ćwiczenie 1
### Pytanie
Dlaczego obsługa kliknięcia zmienia tylko stan i woła render(), zamiast od razu wpisać liczbę do textContent?
Pomyśl, w ilu miejscach trzeba by pamiętać o disabled i klasie max.
### Odpowiedź
Dużo praktyczniej jest zmieniać jedynie stan przy kliknięciu, 
ponieważ przy wpisywaniu liczby od razu do textContent 
trzeba byłoby także pamiętać o disabled i klasie max. W takim przypadku 
trzeba byłoby to pamiętać aż w trzech miejscach, co rozpychałoby kod.

## Ćwiczenie 2
### Pytanie
Gdyby nazwa gry brzmiała <img src=x onerror=alert(1)>, co pokaże Twoja lista? Co by się stało przy li.innerHTML
= el.nazwa? Sprawdź, dopisując taki obiekt do stanu.
### Odpowiedź
Po dodaniu tego obiektu do stanu jego nazwa wyświetlała się jako symbol zepsutego rozmiaru. 
Natomiast do przypisania nazwy użyto li.textContent, to nazwa wyświetlała się normalnie.

## Ćwiczenie 3
### Pytanie
Co się dzieje po usunięciu e.preventDefault()? 
Sprawdź i opisz. Dlaczego dodane gry znikają po odświeżeniu strony?
### Odpowiedź
Usunięcie  e.preventDefault() sprawia, że komunikat o błędzie znika natychmiastowo, 
a poprawna gra zostaje dodana na liste tylko na krótką chwilę.
Dodane gry znikają po odświeżeniu strony, ponieważ są one przechowywane jedynie w pamięci karty przeglądarki.

]