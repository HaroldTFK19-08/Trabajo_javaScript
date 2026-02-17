//Importamos la librería prompt-sync para poder pedir datos por consola
const prompt=require("prompt-sync")();
//Pedimos al usuario que ingrese el numero del mes
let mes=parseInt(prompt("Ingrese el numero del mes (1 al 12):  "));
//condicional if para que el usuario solo pueda ingresar los meses establecidos
if(mes>=1&&mes<=12){
//condicional if para los meses que tienen 31 dias
    if(mes===1||mes===3||mes===5||mes===7||mes===8||mes===10||mes===12){
        console.log("El mes "+mes+" tiene 31 dias");
    }
//else if para los meses que tienen 30 dias    
    else if(mes===4||mes===6||mes===9||mes===11){
        console.log("El mes "+mes+" tiene 30 dias");
    }
//else para el mes de febrero    
    else{
        console.log("El mes "+mes+" tiene 28 o 29 dias dependiendo si el año es bisciesto");
    }
}
//en el caso de que el usuario ingrese un numero diferente del 1 al 12 decirle que ese mes no existe
else{
    console.log("Ese mes no existe");
}