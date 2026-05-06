const express = require('express');
const path = require('path');
const app = express();
// Configuro el servidor para que entienda los datos que vienen del formulario.
// Sin esto, el servidor recibiría el nombre del animal como "undefined".
app.use(express.urlencoded({ extended: true }));
// Ruta inicial: Envía el archivo HTML al navegador cuando el usuario entra la web.
app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'views', 'index.html'));
});
// Interceptor: Recibe el animal, lo guarda en una variable y "salta" a la otra página.
// Uso la técnica de redirección pasando el dato por la URL.
app.post('/enviar-datos', (req, res) => {
const animalCapturado = req.body.animal;
res.redirect(`/ver-resultado?nombre=${animalCapturado}`);
});
// Segunda Vista: Aquí se muestra el resultado final de forma dinámica.
app.get('/ver-resultado', (req, res) => {
const nombreParaMostrar = req.query.nombre;
res.send(`
<div style="font-family: sans-serif; text-align: center; paddingtop: 50px;">
<h1 style="color: #007bff;">Resultado de la Intercepción</h1>
<p style="font-size: 1.2rem;">El animal favorito procesado es:
<strong>${nombreParaMostrar}</strong></p>
<a href="/">Volver</a>
</div>
`);
});
app.listen(3000, () => {
console.log("Servidor activo en el puerto 3000");
});