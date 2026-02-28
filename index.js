const express = require('express');
const app = express();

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

//! Garments api
const garmentsDB = {};

app.get('/garments', (req, res) => {
    let { minPrice, maxPrice } = req.query;

    if(!minPrice) minPrice = 0;
    if(!maxPrice) maxPrice = Infinity;

    const selectedGarments = {};
    for(const [key, value] of Object.entries(garmentsDB)){
        const priceOk = value.price >= minPrice && value.price <= maxPrice;

        if(priceOk) selectedGarments[key] = value;

    }

    res.status(200).json({
        message: 'Required Garments',
        garments: selectedGarments
    });
});

app.get('/garments/:id', (req, res) => {
    const garmentId = req.params.id;
    const retrievedGarment = garmentsDB[garmentId];

    res.status(200).json({
        messsage: 'Required garment',
        garment: retrievedGarment
    });
});

app.post('/garments', (req, res) => {
    const garmentInfo = req.body;

    const garmentIndex = Object.keys(garmentsDB).length;
    garmentsDB[garmentIndex] = garmentInfo;

    res.status(201).json({
        message: 'Garment created'
    });
});

app.patch('/garments/modify-price/:id', (req, res) => {
    const garmentId = req.params.id;
    const { price: newPrice } = req.body;

    garmentsDB[garmentId].price = newPrice;

    res.status(200).json({
        message: 'Garment price updated'
    });

});


app.put('/garments/:id', (req, res) => {
    const garmentId = req.params.id;
    const garmentInfo = req.body;

    garmentsDB[garmentId] = garmentInfo;

    res.status(200).json({
        message: 'garment updated'
    });
});

app.delete('/garments/:id', (req, res) => {
    const garmentId = req.params.id;
    const retrievedGarment = garmentsDB[garmentId];

    delete garmentsDB[garmentId];

    res.status(200).json({
        message: 'Garment deleted',
        retrievedGarment
    });

});




app.listen(port, () => {
    console.log('Listening on port',port);
});