const clientModel = require('../libs/clientsLibs');
const AppError = require('../utils/AppError');

class Client{
    constructor(){}

    static async getAll(){
        const clients = await clientModel.find();

        return clients;
    }

    static async getOne(clientId){
        const retrievedClient = await clientModel.findById(clientId);

        if(!retrievedClient) throw new AppError('Client not found', 404);

        return retrievedClient;
    }

    static async createClient(clientInfo){
        try{
            await clientModel.create(clientInfo);
        }catch(error){
            throw error;
        }
    }

}

module.exports = Client;