
require('dotenv').config();
const { Sequelize } = require('sequelize');

const Sakir = new Sequelize(
    process.env.Sakirname,            // Database name
    process.env.Sakirusername,    // MySQL username
    process.env.Sakirpasswoord,   // MySQL password
    {
        host: process.env.host,
        dialect: 'mysql',
       
    }
);

module.exports = Sakir;
