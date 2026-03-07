const clientDB = require('../libs/clientsLibs');
const AppError = require('../utils/AppError');

class Client{
    constructor(){}

    static getAll(){
        return clientDB;
    }

    static getOne(clientId){
        const retrievedClient = clientDB[clientId];

        if(!retrievedClient) throw new AppError('Client not found', 404);

        return retrievedClient;
    }

    static createClient(clientInfo){
        const clientIndex = Object.keys(clientDB).length;
        clientDB[clientIndex] = clientInfo;
    }

}

module.exports = Client;