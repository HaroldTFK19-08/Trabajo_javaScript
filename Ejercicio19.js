//Importamos la librería prompt-sync para poder pedir datos por consola
const prompt=require("prompt-sync")();
// Pedimos al usuario que ingrese dos números.
let num1=parseInt(prompt("Ingresa el primer numero: "));
let num2=parseInt(prompt("Ingresa el segundo numero: "));
// Aquí se guardará el resultado de la operación.
let resultado;
// Aquí vamos a guardar la opción (signos) que elija el usuario
let signo=prompt("Ingresa el signo operativo (+(suma), -(resta), *(multiplicacion), /(division), %(resto))");
switch(signo){
//caso "+" para la suma de los numeros     
    case "+":
          resultado=num1+num2;
          console.log("El resultado de la suma es "+resultado);
          break;
//caso "-" para la resta de los numeros     
      case "-":
          resultado=num1-num2;
          console.log("El resultado de la resta es "+resultado);
          break;
//caso "*" para la multiplicacion de los numeros       
      case "*":
          resultado=num1*num2;
          console.log("El resultado de la multiplicacion es "+resultado);
          break;
//caso "/" para la division de los numeros       
      case "/":
//Antes de dividir, verificamos que el segundo número no sea 0              
          if(num2!==0){
            resultado=num1/num2
            console.log("El resultado de la division es "+resultado);
          }
          else{
            console.log("Division indeterminada");
          }
          break;
 //caso "%" para el modulo de los numeros      
      case "%":
  // Antes de dividir, verificamos que el segundo número no sea 0              
          if(num2!==0){
            resultado=num1%num2
            console.log("El resultado del resto de la division es "+resultado);
          }
          else{
            console.log("Modulo indeterminado");
          }
          break;
//default para la suma de los numeros       
      default:
         console.log("Operacion indeterminada");
         break;            
}
