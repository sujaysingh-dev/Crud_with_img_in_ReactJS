require('dotenv').config();
const mongoose = require('mongoose');

const dbConnection = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);
        console.log(`Database connected to: ${connect.connection.name}`);
    } catch (error) {
        console.error(`Database connection failed: ${error.message}`);
        process.exit(1);
    }
};

module.exports = dbConnection; 