//Importamos la librería prompt-sync para poder pedir datos por consola
const prompt=require("prompt-sync")();
//Pedimos al usuario que ingrese un numero entero
let num1 = parseInt(prompt("Ingrese un numero entero"));
//if por su el numero ingresado por el usuario es igual a 30
if(num1===30){
   console.log("El numero es igual a 30");
}
//else if por su el numero ingresado por el usuario es mayor a 30
else if(num1>30){
   console.log("El numero es mayor a 30");
}
//else if por su el numero ingresado por el usuario es negativo
else if(num1<0){
   console.log("El numero es negativo");
}
//else if por su el numero ingresado por el usuario es cero
else if(num1===0){
   console.log("El numero es cero");
}
//else if por su el numero ingresado por el usuario es uno
else if(num1===1){
   console.log("Es una unidad");
}
//else if por su el numero ingresado por el usuario es numero potencia de 2
else if( (num1&(num1-1))===0 ){
    console.log("El numero es potencia de 2");
}
//else por su el numero ingresado por el usuario e un numero primo o un numero compuesto
else{
//if para saber si el numero ingresado por el usuario es un numero primo   
    if(num1%num1==0&&num1%1==0){
        console.log("El numero es primo");
    }
//else por su el numero ingresado por el usuario es un numero compuesto    
    else{
        console.log("El numero es compuesto")
    }
}