// Importamos la librería prompt-sync para poder pedir datos por consola
const prompt=require("prompt-sync")();
// Pedimos al usuario que ingrese el dia, mes y año actual
let dia= parseInt(prompt("Ingresa el dia actual: "));
let mes= parseInt(prompt("Ingresa el mes actual: "));
let año= parseInt(prompt("Ingresa el año actual: "));
//esta variable es para saber que meses llevan 30 y 31, ademas de ser utilizado para el caso especial de febrero
let diasMensuales;
//esta variable con valor asignado false es para saber si el año es bisciesto, en este caso es falso esa afirmacion
let Bisciesto=false;
//se crea un condicional por si el año introducido por el usuario es bisciesto
if((año%4==0&&año!==100)||(año%400==0)){
    Bisciesto=true;
}
//se crea este condicional si el usuario ingresa el mes 2
if(mes===2){
//en el caso de que se cumpla, los dias de febrero en un año bisciesto pasa a ser 29 dias
    if(Bisciesto){
        diasMensuales=29;
    }
//en el caso contrario los dias del mes de febrero pasan a ser 28 dias    
    else{
        diasMensuales=28;
    }
}
//Este else if es para los meses que llevan 31 dias
else if(mes===1||mes===3||mes===5||mes===7||mes===8||mes===10||mes===12){
    diasMensuales=31;
}
//en el caso contrario se usan los meses que llevan 30 dias
else{
    diasMensuales=30;
}
//este if es para los dias ingresados por el usuario sean menor a los dias establecidos anteriormente
if(dia<diasMensuales){
    dia++;
}
//en el caso contrario pasaria a ser el primer dia de cada mes, segun la fecha ingresada por el usuario
else{
    dia=1;
//este caso es para los meses que son menores al mes 12 (diciembre) se pasan al mes siguiente    
    if(mes<=12){
        mes++;
    }
//en el caso de lo contrario, el mes se reinicia a 1 y el año aumenta    
    else{
        mes=1;
        año++;
    }
}
//le informo al usuario cual es la fecha del dia siguiente
console.log("La fecha del dia siguiente es "+dia+"/"+mes+"/"+año);