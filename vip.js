export function esVIP (cantProd, total){
    if(cantProd > 20 && total > 1000){
    return true;
    console.log("***Eres cliente VIP***")
} else {
    return false;
}
}