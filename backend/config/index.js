const path = require('path');
require('dotenv').config({
    path: path.join(__dirname, '../.env'),
});

const db = {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
};

module.exports = db;
