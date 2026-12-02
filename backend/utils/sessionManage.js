const session = require('express-session');
const SequelizeStore = require('connect-session-sequelize')(session.Store);
const sequelize = require('../configs/databaseConfig');
require('dotenv').config();

function configureSession(app) {
    const sessionStore = new SequelizeStore({
        db: sequelize,
        table: 'Sessions',
        checkExpirationInterval: 15 * 60 * 1000, // Cisti istekle sesije svakih 15 min
        expiration: 24 * 60 * 60 * 1000 // Sesija traje 24 sata
    });

    app.use(session({
        secret: process.env.SECRET_KEY,
        store: sessionStore,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false, // Na lokalnom HTTP serveru mora biti false
            maxAge: 24 * 60 * 60 * 1000
        }
    }));
}

module.exports = configureSession;