const cors = require('cors')
const express = require('express');
const dotenv = require('dotenv').config();
const userRoutes = require('./routes/userRoutes.js');
const dbConnection = require('./dbConfig/dbConnection.js');


const app = express();
app.use(cors());
const port = process.env.PORT || 8001;

// Database setup
dbConnection();

// Routes setup
app.use('/api', userRoutes);

app.listen(port, () => {
    console.log(`server is running on port : ${port}`)
})



