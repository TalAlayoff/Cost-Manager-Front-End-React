//react/src/rates.js

let rates = {};
let ratesURL = "";

export async function updateRates(url) {
    ratesURL = url;
    try {
        const res = await fetch(url);
        rates = await res.json();
        return rates;
    } catch (err) {
        console.error("Failed to fetch rates", err);
        throw err;
    }
}

export function getRates() {
    return rates;
}

export function getRate(fromCurrency, toCurrency) {
    if (!rates[fromCurrency] || !rates[toCurrency]) return 1;
    return rates[toCurrency] / rates[fromCurrency];
}