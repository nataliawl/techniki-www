# Natalia Włódyka - Odpowiedzi

## Ćwiczenie 1
### Pytanie
Po rozbiciu wpisz w konsoli stan. Co się dzieje i dlaczego (w 07 zmienne było widać)? Dlaczego widok.js sam
importuje stan, zamiast skorzystać z importu w main.js?
### Odpowiedź
Po wpisaniu do konsoli stan pojawia się ReferenceError, 
ponieważ zmienne modułu nie są globalne i przeglądarka ich nie widzi.

widok.js sam importuje stan, ponieważ każdy moduł ma własny zasięg. 
Oznacza to, że moduł sam musi importować to, co potrzebuje.

## Ćwiczenie 2
### Pytanie
Zmień na chwilę adres na brak.json. Jaki status pokazuje Network? Czy bez warunku if (!odpowiedz.ok) fetch sam
zgłosiłby błąd? Po co ten warunek?
### Odpowiedź
Po zmienieniu adresu na brak.json Network pokazuje status 404 (Not Found). Bez warunku fetch nie zgłasza nam błędu, 
lecz pojawia się inny błąd: Uncaught SyntaxError. Warunek ten stosujemy, aby fetch jasno wskazywało gdzie pojawił się błąd.

## Ćwiczenie 3
### Pytanie
Usuń na chwilę pierwsze render() w wczytaj(). Co widzi użytkownik w czasie opóźnienia? Skąd pochodzi treść
komunikatu przy zepsute.json?
### Odpowiedź
Po usunięciu pierwszego render nie pojawia się komunikat o wczytywaniu danych. 
W czasie opóźnienia użytkownik widzi uprzednio załadowany stan.
Komunikat przy zepsute.json pochodzi od funkcji JSON.parse().