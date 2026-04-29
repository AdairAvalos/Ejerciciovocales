let energia = 100;

console.log(`Tu energia con la que empiezas equivale a ${energia}%`);
console.log(`Si sales a correr tu energia baja a ${energia = energia - 25}%`);
if (energia >= 50) {
    console.log("Estas con mucha energia");
} else if (energia < 50) {
    console.log("Estas cansado");
}

console.log(`Si despues de correr vas al parque tu energia bajaria a ${energia = energia - 40}%`);
if (energia >= 50) {
    console.log("Estas con mucha energia");
} else if (energia < 50) {
    console.log("Estas cansado");
}

console.log(`Si de ahi te vas a la casa gastas energia y bajara al ${energia = energia - 30}%`);
if (energia >= 50) {
    console.log("Estas con mucha energia");
} else if (energia < 50) {
    console.log("Estas cansado");
}

console.log(`Pero si llegaste a descandar recargas energia y subes a un ${energia = energia + 50}%`);
console.log(`Tu energia final es de un ${energia}%`);
if (energia >= 50) {
    console.log("Estas con mucha energia");
} else if (energia < 50) {
    console.log("Estas cansado");
} 
