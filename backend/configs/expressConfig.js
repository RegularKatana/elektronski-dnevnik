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
const employeeClassRoutes = require('../routes/EmployeeClassRoutes');
const employeeSubjectRoutes = require('../routes/EmployeeSubjectRoutes');
const classSessionRoutes = require('../routes/ClassSessionRoutes');
const attendanceRoutes = require('../routes/AttendanceRoutes');
const testRoutes = require('../routes/TestRoutes');
const cookieRoutes = require('../routes/CookieRoutes');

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

    // Sve API rute aplikacije
    app.use(`${apiUrl}/auth`, authRoutes);
    app.use(`${apiUrl}/schools`, schoolRoutes);
    app.use(`${apiUrl}/classes`, classRoutes);
    app.use(`${apiUrl}/subjects`, subjectRoutes);
    app.use(`${apiUrl}/users`, userRoutes);
    app.use(`${apiUrl}/employees`, employeeRoutes);
    app.use(`${apiUrl}/parents`, parentRoutes);
    app.use(`${apiUrl}/students`, studentRoutes);
    app.use(`${apiUrl}/employee-classes`, employeeClassRoutes);
    app.use(`${apiUrl}/employee-subjects`, employeeSubjectRoutes);
    app.use(`${apiUrl}/class-sessions`, classSessionRoutes);
    app.use(`${apiUrl}/attendances`, attendanceRoutes);
    app.use(`${apiUrl}/tests`, testRoutes);
    app.use(`${apiUrl}/cookies`, cookieRoutes);

    return app;
}

module.exports = configureExpress;