const express = require('express');
const clientRouter = express.Router();
const clientServices = require('../services/clientsServices');

clientRouter.get('/clients', async (req, res, next) => {
    try{
        const selectedClients = await clientServices.getAll();

        res.status(200).json({
            message: 'client list',
            clients: selectedClients
        });
    }catch(error){
        next(error);
    }
});

clientRouter.get('/clients/:id', async (req, res, next) => {

    try {
        const clientId = req.params.id;

        const retrievedClient = await clientServices.getOne(clientId);

        res.status(200).json({
            message: 'required client',
            client: retrievedClient
        });
    }catch(error){
        next(error);
    }

});

clientRouter.post('/clients', async (req, res, next) => {
    try{
        const clientInfo = req.body;

        await clientServices.createClient(clientInfo);

        res.status(201).json({
            message: 'Client created'
        });
    }catch(error){
        next(error);
    }
});

module.exports = clientRouter;