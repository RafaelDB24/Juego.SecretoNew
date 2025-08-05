/*
function saludo(){
    console.log('¡Hola, Mundo!');
    return;
}
saludo();

function saludos(name= prompt('Indiqueme su nombre')){
    console.log(`Hola ${name}`);
    return;
}

saludos();

function multi(numero = prompt('Me indicas un numero por favor')){
    console.log(numero*2);
    return;
}

multi();

function promedio(a,b,c,resul){
    a=parseInt(prompt('me indicas un numero: ')) ;
    b=parseInt(prompt('me indicas un segundo numero: ')); 
    c=parseInt(prompt('me indicas un terce numero'));

     resul=(a + b + c) / 3 ;
    console.log(resul);
    return;
}

promedio();

-------------------------------------------

function mayor (a,b){

    a = parseInt(prompt('indicame un numero positivo'));
    b = parseInt(prompt('indicame un segundo numero positivo'));

    if(a > b){
        alert(`el numero mayor es ${a}`);
    }else{
        alert(`el numero mayor es ${b}`);
    }
    return;
}

mayor();

----------------------------------------------------------------------
function numero(a, resul){

    a = parseInt(prompt('Indicame un numero'));
    resul= a*a;
    alert(`El numero introducido es ${a} multiplicado por el mismo numero el resultado es: ${resul}`);
    return;
}

numero();

----------------------------------------------
Desafio: Hora de practicar Curso 2. clase 3 ejercicio 9.
----Crea una función que calcule el índice de masa corporal (IMC) de una persona a partir de su altura en metros y 
    peso en kilogramos, que se recibirán como parámetros.
    
    function imc(peso, altura, calculo){
     peso = parseFloat(prompt('Me indias tu peso corporal en kilogramos: '));
     altura = parseFloat(prompt('Me indicas tu altura'));
    calculo = peso/ (altura * altura);
    alert(`Es decir que tu IMC es= ${calculo}`);

}

imc();

-----------------------------------------------------------
Crea una función que calcule el valor del factorial de un número pasado como parámetro.

let x= parseInt(prompt('indicame un numero del 1 al 10'));
function factorial(n) {
  return (n != 1) ? n * factorial(n - 1) : 1;
}

alert( factorial(x) );


----------------------------------------
Crea una función que convierta un valor en dólares, pasado como parámetro, y devuelva el valor equivalente en reales
(moneda brasileña,si deseas puedes hacerlo con el valor del dólar en tu país). 
Para esto, considera la cotización del dólar igual a R$4,80.
---
function conversion(dolares,oper){
    dolares= parseFloat(prompt('indicame cuantos dolares convertiras a pesos mexicanos'));
    oper= dolares*4.80;
    alert(`tu conversion de dolares a pesos mexicanos es de: ${oper}`);
    return;
}


conversion();
--------------------
Crea una función que muestre en pantalla el área y el perímetro de una sala rectangular, utilizando la altura 
y la anchura que se proporcionarán como parámetros.

function calculoSala(altura, ancho, perimetro, area){
    altura= parseFloat(prompt('Indicame la altura de la sala: '));
    ancho = parseFloat(prompt('Indicame el ancho de la sala: '));

    perimetro= (altura+altura)+(ancho+ancho);
    area= altura * ancho;
 
    alert(`El perimetro de tu sala es: ${perimetro}cm.`);
    alert(`El area de tu sala es: ${area}cm2`);
    return;
}

calculoSala();


------------------
Crea una función que muestre en pantalla la tabla de multiplicar de un número dado como parámetro.
function tablaMultiplicar(numero) {
  for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;
    console.log(`${numero} x ${i} = ${resultado}`);
  }
}

// Ejemplo de uso:
tablaMultiplicar(3); // Imprime la tabla del 5

----------------------------------------------------
////////////////////////////////////////////////////77
-----------------------------------------------------

HORA DE PRACTICAR CURSO 2 CLASE 4 ACTIVIDAD 8


let listaGenerica=[];

let lenguajesDeProgramacion = [];
lenguajesDeProgramacion.push('JavaScript','C','C++','Kotlin','Python');
lenguajesDeProgramacion.push('Java','Ruby','GoLang');

function mostrar(){
    console.log(lenguajesDeProgramacion.reverse());
    return;
}
mostrar();
-----------------------------------------

function calcularPromedio(numeros) {
  if (numeros.length === 0) {
    return 0; // Manejar el caso de una lista vacía para evitar errores
  }

  let suma = 0;
  for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
  }
  return suma / numeros.length;
}

// Ejemplo de uso:
const lista = [8, 10, 9, 5, 8];
const promedio = calcularPromedio(lista);
console.log("El promedio es:", promedio);
((((((((((((((((((88))))))))))))))))))


Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.


function encontrarMayor(array) {
  if (array.length === 0) {
    return undefined; // Manejar el caso de un array vacío
  }

  let mayor = array[0]; // Inicializar con el primer elemento

  for (let i = 1; i <  array.length; i++) {
    if (array[i] > mayor) {
      mayor = array[i];
    }
  }

  return mayor;
}

 function encontrarmenor(array) {
  if (array.length === 0) {
    return undefined; // Manejar el caso de un array vacío
  }

  let menor = array[0]; // Inicializar con el primer elemento

  for (let i = 1; i <  array.length; i++) {
    if (array[i] < menor) {
      menor = array[i];
    }
  }

  return menor;
}



// Ejemplo de uso:
const numeros = [9, 2, 7, 5, 4, 8];
const numeroMasGrande = encontrarMayor(numeros);
const numeroMenor = encontrarmenor(numeros);
console.log("El número más grande es:", numeroMasGrande, "y el numero menor es: ",numeroMenor); 

*/


