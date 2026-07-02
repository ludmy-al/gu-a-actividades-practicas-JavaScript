// Actividad 8. Arreglo de notas
// Consigna: Creá un arreglo con 5 notas. Calculá el promedio usando un bucle y mostrá si el
// alumno aprobó o no.
// Objetivo: Practicar arreglos y bucles en conjunto.
// Pista: Recorre el arreglo sumando cada nota con un bucle for, luego se divide por notas.length
// para obtener el promedio.

let notas = [6, 8, 9, 8, 10];
let suma_notas = 0;
let promedio = 0;

for (let i = 0; i < notas.length; i++) {
  suma_notas = suma_notas + notas[i];
}

promedio = suma_notas / notas.length;

console.log(promedio);
