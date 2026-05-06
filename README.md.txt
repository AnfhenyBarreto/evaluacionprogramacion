Evaluación de Programación - UNETI 🚀

Este repositorio contiene la solución técnica para la evaluación de la unidad curricular **Programación** de la Universidad Nacional Experimental de las Telecomunicaciones e Informática (UNETI). El proyecto demuestra habilidades en el manejo de entornos asíncronos con **Node.js** y tipado fuerte con **TypeScript**.

Estructura del Proyecto

El repositorio está organizado de la siguiente manera:

* `Ejercicio_1_Node/`: Servidor backend desarrollado con **Express**. Implementa una lógica de "intercepción" de datos mediante un formulario HTML y redireccionamiento dinámico.
* `Ejercicio_2_TypeScript/`: Implementación de lógica de negocios utilizando **Interfaces** y **Enums** para la gestión de un catálogo de cine.
* `dist/`: Carpeta que contiene los archivos transpilados de TypeScript a JavaScript listos para ejecución.

Tecnologías Utilizadas

* **Runtime:** Node.js (v24.15.0)
* **Framework:** Express.js
* **Lenguaje:** TypeScript / JavaScript (ES6)
* **Herramientas:** NPM, TSC (TypeScript Compiler)

Instrucciones de Ejecución

1. Pre-requisitos
Asegúrate de tener instalado Node.js en tu sistema. Luego, clona el repositorio e instala las dependencias necesarias:
```bash
npm install
```

2. Ejecutar Ejercicio 1 (Servidor Node.js)
Para iniciar el servidor de intercepción de datos:
```bash
node Ejercicio_1_Node/app.js
```
El servidor estará disponible en `http://localhost:3000`.

### 3. Ejecutar Ejercicio 2 (TypeScript)
Para visualizar el reporte de películas por consola, primero se debe transpilar el código y luego ejecutarlo:
```bash
# Transpilar el código
npx tsc Ejercicio_2_TypeScript/ejercicio2.ts --target es6 --module commonjs --outDir dist

# Ejecutar el resultado
node dist/ejercicio2.js
```

Autor
* **Anfherny Barreto** - Estudiante de Ingeniería en Informática (UNETI)
