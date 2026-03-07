const express = require('express');
const app = express();
const connectDB = require('./config/db')
const { globalMw, hierarMw, specificMw } = require('./middlewares/sampleMw');
const { printErrorHandler, generalErrorHandler } = require('./middlewares/errorHandlers');
const garmentRouter = require('./routers/garmentsRouters');
const clientRouter = require('./routers/clientsRouters');
const ticketRouter = require('./routers/ticketsRouters');

//! Tarea: Realizar las 5 acciones (Crear, ver todos, ver uno, actualizar y borras)
//!        para la entidad Cliente

const port = process.env.PORT;

// Enlace de middlewares
app.use(express.json());
app.use(globalMw) // Enlazando un mw de forma global
app.use('/hello', hierarMw); // Enlazando un mw de manera jerárquica

// Enlazando routers
app.use('/', garmentRouter);
app.use('/', clientRouter);
app.use('/tickets', ticketRouter);

// Endpoints de prueba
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

app.use(printErrorHandler);
app.use(generalErrorHandler);

const startServer = async () => {
    try{
        await connectDB();
        app.listen(port, () => {
            console.log('Listening on port',port);
        });
    }catch(error){
        console.log('Error connecting to DB');
        process.exit(1);
    }
}

startServer();
