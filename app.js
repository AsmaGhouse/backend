// filepath: d:\backend-project\mini-ecommarce\backend\app.js
const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');  
dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });
const products = require('./routes/product');
const orders = require('./routes/order');
const connectDatabase = require('./config/connectDatabase');
connectDatabase();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: 'http://localhost:4200' }))
app.use('/api/v1', products);
app.use('/api/v1', orders);
app.listen(process.env.PORT, () => {
    console.log(`Server listening on port ${process.env.PORT} in ${process.env.NODE_ENV} mode. DB_URI is ${process.env.DB_URI}`);
});