const DB = require('../libs/ticketsLibs');

class Ticket{
    constructor(){}

    static getAll(){
        return DB;
    }

    static getOne(id){
        const retrievedObject = DB[id];

        return retrievedObject;
    }

    static create(info){
        const index = Object.keys(DB).length;
        DB[index] = info;
    }

}

module.exports = Ticket;