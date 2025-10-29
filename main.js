const prompt = require("prompt-sync")();
const fecha = prompt("Ingrese una fecha (YYYY-MM-DD): ");
fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${fecha}/v1/currencies/eur.json`)
.then(r=>r.json())
.then(d=>console.log(`El EURO en Argentina el ${fecha} está cotizado en ${d.eur.ars} ARS`))