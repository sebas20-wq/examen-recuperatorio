const p=require('prompt-sync')();
const c=p('Ingrese código de moneda (ej: EUR, ARS): ').toUpperCase();
fetch('https://api.exchangerate.fun/latest').then(r=>r.json())
.then(d=>{
  const v=d.rates[c];
  console.log(`1 USD = ${v ? v.toFixed(2) + ' ' + c : 'Código no encontrado.'}`);
});