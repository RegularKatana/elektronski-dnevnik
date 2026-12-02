const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const configureSession = require('../utils/sessionManage');
const initializePassport = require('../utils/auth');
const { apiUrl } = require('../utils/const');

const authRoutes = require('../routes/AuthRoutes');

function configureExpress() {
    const app = express();

    app.use(cors({
        origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
        credentials: true
    }));

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(cookieParser());

    configureSession(app);
    initializePassport();

    app.use(passport.initialize());
    app.use(passport.session());

    // API rute
    app.use(`${apiUrl}/auth`, authRoutes);

    return app;
}

module.exports = configureExpress;