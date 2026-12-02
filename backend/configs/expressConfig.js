const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const passport = require('passport');
const configureSession = require('../utils/sessionManage');
const initializePassport = require('../utils/auth');
const { apiUrl } = require('../utils/const');

const authRoutes = require('../routes/AuthRoutes');
const schoolRoutes = require('../routes/SchoolRoutes');
const classRoutes = require('../routes/ClassRoutes');
const subjectRoutes = require('../routes/SubjectRoutes');
const userRoutes = require('../routes/UserRoutes');
const employeeRoutes = require('../routes/EmployeeRoutes');
const parentRoutes = require('../routes/ParentRoutes');
const studentRoutes = require('../routes/StudentRoutes');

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
    app.use(`${apiUrl}/schools`, schoolRoutes);
    app.use(`${apiUrl}/classes`, classRoutes);
    app.use(`${apiUrl}/subjects`, subjectRoutes);
    app.use(`${apiUrl}/users`, userRoutes);
    app.use(`${apiUrl}/employees`, employeeRoutes);
    app.use(`${apiUrl}/parents`, parentRoutes);
    app.use(`${apiUrl}/students`, studentRoutes);

    return app;
}

module.exports = configureExpress;