//Importamos la librería prompt-sync para poder pedir datos por consola
const prompt=require("prompt-sync")();
//Pedimos al usuario que ingrese los dias de estancia que va a estar y la distancia que esta en el ticket
let diasEstancia=parseInt(prompt("Cuantos dias de estancia vas a estar?: "));
let distancia=parseInt(prompt("Cual es la distancia a recorrer? : "));
//declaramos la variable y le asignamos el valor de 2.5 euros
let precio=2.5;
//le asigno un valor al precio final a las boletas ida y vuelta
let preciofinal=precio*2*distancia;
//este if es para los viajes que van mas de 800 km de distancia y que sean de 7 dias de estancia, se les aplica un descuento del 30%
if(distancia>800&&diasEstancia>7){   
   preciofinal=preciofinal-(preciofinal*0.3);
   console.log("El precio final es de "+preciofinal+" euros");
}
//en el caso de que sea contrario solo se calcula el precio normalmente
else{
   preciofinal;
   console.log("El precio final es de "+preciofinal+" euros");
}