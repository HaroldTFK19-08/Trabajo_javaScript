//Importamos la librería prompt-sync para poder pedir datos por consola
const prompt= require("prompt-sync")();
//Pedimos al usuario que ingrese tres numeros
let num1=parseInt(prompt("Ingresa el primer numero: "));
let num2=parseInt(prompt("Ingresa el segundo numero: "));
let num3=parseInt(prompt("Ingresa el tercer numero: "));
//if para saber si los numeros ingresados van en orden numerico
if((num1<=num2)&&(num2<=num3)){
    console.log("Los numeros estan en orden");
}
//else si los numeros ingresados van en desorden numerico
else{
    console.log("Los numeros estan en desorden");
}