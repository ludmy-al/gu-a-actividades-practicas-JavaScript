// Nombre del estudiante
let nombre = "Ludmila";

// Arreglo con las notas
let notas = [8, 7, 6, 9];

// Variable acumuladora
let suma = 0;

// Recorrer el arreglo
for (let i = 0; i < notas.length; i++) {
  suma += notas[i];
}

// Calcular el promedio
let promedio = suma / notas.length;

// Mostrar nombre y promedio
console.log("Nombre: " + nombre);
console.log("Promedio: " + promedio.toFixed(1));

// Clasificar el resultado
if (promedio >= 7) {
  console.log("Muy bueno");
} else if (promedio >= 6) {
  console.log("Aprobado");
} else {
  console.log("Desaprobado");
}
