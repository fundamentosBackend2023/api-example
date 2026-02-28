const express = require('express');
const app = express();
const garmentRouter = require('./routers/garmentsRoute')

//! Tarea: Realizar las 5 acciones (Crear, ver todos, ver uno, actualizar y borras)
//!        para la entidad Cliente

const port = process.env.PORT;

const globalMw = (req, res, next) => {
    console.log('Hello from global mw');
    next();
}

const hierarMw = (req, res, next) => {
    console.log('This is a hierarchy mw');
    next();
}

const specificMw = (req, res, next) => {
    console.log('Specific execution');
    next();
}

app.use(express.json());
app.use(globalMw) // Enlazando un mw de forma global
app.use('/hello', hierarMw); // Enlazando un mw de manera jerárquica

app.use('/', garmentRouter);

app.get('/', (req, res) => {
    res.json({ message: 'hello'})
});

app.get('/hello',
    specificMw,
    (req, res) => {
        res.send('This is a plane greeting');
});

app.get('/hello/special', (req, res) => {
    res.send('HELLOOOOOOOOOO!!');
});


app.listen(port, () => {
    console.log('Listening on port',port);
});