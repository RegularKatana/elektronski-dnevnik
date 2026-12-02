const sequelize = require('./configs/databaseConfig');
require('dotenv').config();

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('[BAZA] Uspjesno povezano sa Supabase PostgreSQL bazom!');
    } catch (error) {
        console.error('[GRESKA] Nije moguce povezati se sa bazom:', error);
    }
}

startServer();