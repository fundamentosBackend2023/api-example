const express = require('express');
const router = express.Router();
const Services = require('../services/ticketsServices');

router.get('/', (req, res) => {
    const selectedObjects = Services.getAll();

    res.status(200).json({
        message: 'tickets list',
        clients: selectedObjects
    })
});

router.get('/:id', (req, res) => {
    const id = req.params.id;

    const retrievedObject = Services.getOne(id);

    res.status(200).json({
        message: 'required ticket',
        client: retrievedObject
    })

});

router.post('/', (req, res) => {
    const info = req.body;

    Services.create(info);

    res.status(201).json({
        message: 'Ticket created'
    })
});

module.exports = router;