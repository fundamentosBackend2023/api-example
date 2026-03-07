const mongoose = require('mongoose');

const connectDB = async () => {
    const url = process.env.MONGO_URL;

    if(!url){
        throw new Error('Mongo URL is not an env variable');
    }

    await mongoose.connect(url);
    console.log('Mongo db connected!');

}

module.exports = connectDB;