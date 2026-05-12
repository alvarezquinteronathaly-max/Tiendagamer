import {calcularEnvio} from "./envio.js";
import {calcularDescuento} from "./descuentos.js";
import {esVIP} from "./vip.js";

let nombre = "Nathaly";
let cantProd = 23;
let total = 1479;

console.log(`Hola ${nombre}`);
console.log(calcularEnvio(cantProd));
console.log(esVIP(cantProd, total));
