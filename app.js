const express = require('express');
const path = require('path');
const app = express();

// Configuro Node para que pueda leer el texto que viene del formulario HTML
app.use(express.urlencoded({ extended: true }));

// RUTA INICIAL: Aquí simplemente mando el archivo HTML al navegador cuando alguien entra
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// INTERCEPCIÓN: Aquí capturo el nombre del animal que el usuario escribió.
// No muestro nada todavía, solo lo recibo y "redirecciono" a la otra página
app.post('/enviar-datos', (req, res) => {
    const animalElegido = req.body.animal; // Guardo lo que escribió el usuario en una variable
    res.redirect(`/ver-resultado?nombre=${animalElegido}`); // Lo mando a la otra página por la URL
});

// RUTA DE RESULTADO: Aquí extraigo el nombre que mandé arriba y lo pinto en pantalla
app.get('/ver-resultado', (req, res) => {
    const nombreParaMostrar = req.query.nombre;
    res.send(`
        <div style="font-family: Arial;">
            <h1>Página de Resultado</h1>
            <p>El animal favorito que interceptamos es: <strong>${nombreParaMostrar}</strong></p>
            <a href="/">Regresar al formulario</a>
        </div>
    `);
});

app.listen(3000, () => {
    console.log("Servidor activo en http://localhost:3000");
});