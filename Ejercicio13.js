//Importamos la librería prompt-sync para poder pedir datos por consola
const prompt=require("prompt-sync")();
//Pedimos al usuario que ingrese el primer numero y el segundo numero
let num1=parseFloat(prompt("Ingresa el primer numero"));
let num2=parseFloat(prompt("Ingresa el segundo numero"));
//declaramos la variable resultado
let resultado;
//pedimos al usuarios que intruduzca las opciones (1 al 3) de la operacion que quiere hacer el usuario
let opciones=parseInt("Introduce 1 si quieres sumar \n Introduce 2 si quieres multiplicar \n Introduce 3 si quieres dividir el numero");
switch(opciones){
//caso 1 para la suma de los numeros  
    case 1:
      resultado=num1+num2;
      console.log("El resultado de la suma es "+resultado);
      break;
//caso 2 para la multiplicacion de los numeros    
      case 2:
      resultado=num1*num2;
      console.log("El resultado de la multiplicacion es "+resultado);
      break;  
//caso 3 para la division
      case 3:
//if para que el denominador no pueda ser cero, de lo contrario no se puede hacer la division        
      if(num2!==0){
        resultado=num1/num2
        console.log("El resultado de la division es "+resultado);
      }else{
        console.log("No se puede hacer esa division (indeterminado)");
      }
//default si el usuario introduce una opcion diferente a las anteriores      
    default:
      console.log("operacion invalida"); 
      break;           
}