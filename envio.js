

export function calcularEnvio (cantProd){
    if(cantProd < 3){
        return "No se permiten compras menores a 3 productos";
    }  else if (cantProd >= 3 && cantProd <= 10){
        return "El costo de envío es de $15 USD"
    } else {
        return "El envio es gratuito";
    }
}