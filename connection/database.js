const { Sequelize } = require('sequelize');
const db  = require('../config/index')
require('dotenv').config();

const sequelize = new Sequelize(
    db.database,
    db.username,
    db.password,
    {
        host:db.host,
        port:db.port,
        dialect: "mysql",
        dialectOptions: {
            allowPublicKeyRetrieval: true
        }
    }
);

module.exports = sequelize;