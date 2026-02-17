//Importamos la librería prompt-sync para poder pedir datos por consola
const prompt=require("prompt-sync")();
//Pedimos al usuario que ingrese un caracter
let char=prompt("Ingrese un caracter: ");
//if para que solo el usuario pueda ingresar un caracter
if(char.length===1){
//if para saber si el caracter ingresado por el usuario es un digito    
    if(char>=0&&char<=9){ 
        console.log("El caracter introducido es un digito");
    }
//else if para saber si el caracter ingresado por el usuario es un signo de puntuacion      
    else if(char==="."||char===";"||char==="¿"||char===":"||char==="?"||char==="("||char===")"||char===","){
        console.log("El caracter introducido son signos de puntuacion");
    }
//else if para saber si el caracter ingresado por el usuario es un signo especial    
    else if(char==="@"||char==="#"||char==="$"||char==="%"||char==="&"||char==="+"||char==="/"){
        console.log("El caracter introducido son signos especiales");
    }
//else para saber si el caracter ingresado por el usuario es un alfabeto     
    else{
        console.log("El caracter introducido es un alfabeto");
    }
}
//else si el usuario ingresa mas de 1 caracter
else{
    console.log("Existe mas de un caracter");
}