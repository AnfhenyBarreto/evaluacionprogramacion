"use strict";
// Uso ENUMS para que no haya errores de dedo al escribir géneros o países.
// Es como crear un menú desplegable pero a nivel de código.
var Genero;
(function (Genero) {
    Genero["CienciaFiccion"] = "Ciencia Ficci\u00F3n";
    Genero["Comedia"] = "Comedia";
    Genero["Terror"] = "Terror";
})(Genero || (Genero = {}));
var Pais;
(function (Pais) {
    Pais["Venezuela"] = "Venezuela";
    Pais["Japon"] = "Jap\u00F3n";
    Pais["EEUU"] = "Estados Unidos";
})(Pais || (Pais = {}));
// Creo mi lista de películas siguiendo el molde anterior.
const catalogoPeliculas = [
    { nombre: "Papita, Maní, Tostón", genero: Genero.Comedia, pais: Pais.Venezuela },
    { nombre: "El Exorcista", genero: Genero.Terror, pais: Pais.EEUU }
];
// Recorro la lista para mostrar el reporte técnico.
catalogoPeliculas.forEach((peli, index) => {
    console.log(`${index + 1}. Título: ${peli.nombre} | Origen:
${peli.pais}`);
});
