const express = require('express');
const clientRouter = express.Router();
const clientServices = require('../services/clientsServices');

clientRouter.get('/clients', (req, res) => {
    const selectedClients = clientServices.getAll();

    res.status(200).json({
        message: 'client list',
        clients: selectedClients
    })
});

clientRouter.get('/clients/:id', (req, res) => {
    const clientId = req.params.id;

    const retrievedClient = clientServices.getOne(clientId);

    res.status(200).json({
        message: 'required client',
        client: retrievedClient
    })

});

clientRouter.post('/clients', (req, res) => {
    const clientInfo = req.body;

    clientServices.createClient(clientInfo);

    res.status(201).json({
        message: 'Client created'
    })
});

module.exports = clientRouter;