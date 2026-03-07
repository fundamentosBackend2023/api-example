const garmentsDB = require('../libs/garmentsLibs');

class Garment {
    constructor(){}

    static getAllGarments(minPrice, maxPrice){

        if(!minPrice) minPrice = 0;
        if(!maxPrice) maxPrice = Infinity;

        const selectedGarments = {};
        for(const [key, value] of Object.entries(garmentsDB)){
            const priceOk = value.price >= minPrice && value.price <= maxPrice;

            if(priceOk) selectedGarments[key] = value;

        }

        return selectedGarments;

    }

    static getOneGarment(garmentId){
        const retrievedGarment = garmentsDB[garmentId];
        return retrievedGarment;
    }

    static createGarment(garmentInfo){
        const garmentIndex = Object.keys(garmentsDB).length;
        garmentsDB[garmentIndex] = garmentInfo;
        return true;
    }

    static modifyPrice(garmentId, newPrice){
        garmentsDB[garmentId].price = newPrice;
        return true;
    }

    static updateGarment(garmentId, garmentInfo){
        garmentsDB[garmentId] = garmentInfo;
        return true;
    }

    static deleteGarment(garmentId){
        const retrievedGarment = garmentsDB[garmentId];

        delete garmentsDB[garmentId];

        return retrievedGarment;
    }

}

module.exports = Garment;