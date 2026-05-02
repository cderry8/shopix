const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const MONGO_URL = process.env.MONGODB_URI;



const db = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log('✅ MongoDB connected successfully ✅');
    } catch (error) {
        console.error("there was an error :" + error)
        process.exit(1);
    }
}

module.exports = db;