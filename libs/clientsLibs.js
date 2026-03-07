const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Client name is required'],
    },
    spentAmount: {
        type: Number,
        default: 0,
        min: [0, 'spentAmount cannot be negative']
    }
});

const clientModel = mongoose.model('Client', clientSchema);

module.exports = clientModel;