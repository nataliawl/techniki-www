export async function pobierzDane(adres){
    const odpowiedz = await fetch(adres);
    odpowiedz.status;
    if (!odpowiedz.ok){
        throw new Error(`${odpowiedz.status} - Nie udało się pobrać danych!`);
    }
    const dane = await odpowiedz.json();
    return dane;
}