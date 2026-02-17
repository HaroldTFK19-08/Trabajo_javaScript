//Importamos la librería prompt-sync para poder pedir datos por consola
const prompt=require("prompt-sync")();
//Pedimos al usuario que ingrese un numero del 1 al 7 (dias de la semana).
let dia = parseInt(prompt("Ingrese un número del 1 al 7: "));
//ponemos unas condiciones para cada dia de la semana, que dara con su dia.
if (dia === 1) {
    console.log("Lunes");
}
else if (dia === 2) {
    console.log("Martes");
}
else if (dia === 3) {
    console.log("Miércoles");
}
else if (dia === 4) {
    console.log("Jueves");
}
else if (dia === 5) {
    console.log("Viernes");
}
else if (dia === 6) {
    console.log("Sábado");
}
else if (dia === 7) {
    console.log("Domingo");
}
//en el case de que sea otro numero, le diremos al usuario que el dia que ingreso es invalido
else {
    console.log("Número inválido");
}