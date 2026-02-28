const express = require('express');
const garmentRouter = express.Router();
const garmentServices = require('../services/garmentsServices');

garmentRouter.get('/garments', (req, res) => {
    let { minPrice, maxPrice } = req.query;

    const selectedGarments = garmentServices.getAllGarments(minPrice, maxPrice)

    res.status(200).json({
        message: 'Required Garments',
        garments: selectedGarments
    });
});

garmentRouter.get('/garments/:id', (req, res) => {
    const garmentId = req.params.id;

    const retrievedGarment = garmentServices.getOneGarment(garmentId);

    res.status(200).json({
        messsage: 'Required garment',
        garment: retrievedGarment
    });
});

garmentRouter.post('/garments', (req, res) => {
    const garmentInfo = req.body;

    garmentServices.createGarment(garmentInfo);

    res.status(201).json({
        message: 'Garment created'
    });
});

garmentRouter.patch('/garments/modify-price/:id', (req, res) => {
    const garmentId = req.params.id;
    const { price: newPrice } = req.body;

    garmentServices.modifyPrice(garmentId, newPrice);

    res.status(200).json({
        message: 'Garment price updated'
    });

});


garmentRouter.put('/garments/:id', (req, res) => {
    const garmentId = req.params.id;
    const garmentInfo = req.body;

    garmentServices.updateGarment(garmentId, garmentInfo);

    res.status(200).json({
        message: 'garment updated'
    });
});

garmentRouter.delete('/garments/:id', (req, res) => {
    const garmentId = req.params.id;

    const retrievedGarment = garmentServices.deleteGarment(garmentId);

    res.status(200).json({
        message: 'Garment deleted',
        retrievedGarment
    });

});

module.exports = garmentRouter