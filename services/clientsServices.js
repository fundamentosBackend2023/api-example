const clientDB = require('../libs/clientsLibs');

class Client{
    constructor(){}

    static getAll(){
        return clientDB;
    }

    static getOne(clientId){
        const retrievedClient = clientDB[clientId];

        return retrievedClient;
    }

    static createClient(clientInfo){
        const clientIndex = Object.keys(clientDB).length;
        clientDB[clientIndex] = clientInfo;
    }

}

module.exports = Client;