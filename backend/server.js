const sequelize = require('./configs/databaseConfig');
const constants = require('./utils/const');
require('dotenv').config();

// 1. Sifarnici (bez stranih kljuceva)
const Role = require('./models/Role');
const SchoolPropertyType = require('./models/SchoolPropertyType');
const SchoolType = require('./models/SchoolType');
const Subdivision = require('./models/Subdivision');
const Subject = require('./models/Subject');
const Conduct = require('./models/Conduct');
const Grade = require('./models/Grade');
const TestCategory = require('./models/TestCategory');

// 2. Osnovni entiteti
const User = require('./models/User');
const School = require('./models/School');
const Class = require('./models/Class');

// 3. Profili korisnika (Parent prije Student!)
const Employee = require('./models/Employee');
const Parent = require('./models/Parent');
const Student = require('./models/Student');

// 4. Vezne tabele (N:M)
const ClassSubject = require('./models/ClassSubject');
const EmployeeClass = require('./models/EmployeeClass');
const EmployeeSubject = require('./models/EmployeeSubject');

// 5. Evidencija nastave i sesije
const ClassSession = require('./models/ClassSession');
const Attendance = require('./models/Attendance');
const Test = require('./models/Test');
const Sessions = require('./models/Sessions');
const Cookie = require('./models/Cookie');

async function seedLookupTables() {
    const lookups = [
        { model: Role, data: constants.userRoles, idKey: 'roleId', nameKey: 'roleName' },
        { model: SchoolPropertyType, data: constants.schoolPropertyType, idKey: 'schoolPropertyTypeId', nameKey: 'schoolPropertyTypeName' },
        { model: SchoolType, data: constants.schoolType, idKey: 'schoolTypeId', nameKey: 'schoolTypeName' },
        { model: Subdivision, data: constants.schoolSubdivision, idKey: 'subdivisionId', nameKey: 'subdivisionName' },
        { model: Subject, data: constants.schoolSubject, idKey: 'subjectId', nameKey: 'subjectName' },
        { model: Conduct, data: constants.studentConduct, idKey: 'conductId', nameKey: 'conductName' },
        { model: Grade, data: constants.studentGrade, idKey: 'gradeId', nameKey: 'gradeValue' },
        { model: TestCategory, data: constants.testCategory, idKey: 'testCategoryId', nameKey: 'testCategoryName' }
    ];

    for (const item of lookups) {
        for (const [name, id] of Object.entries(item.data)) {
            await item.model.upsert({
                [item.idKey]: id,
                [item.nameKey]: name
            });
        }
    }
}

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('[BAZA] Uspjesno povezano sa Supabase PostgreSQL bazom!');

        await sequelize.sync({ alter: true });
        console.log('[BAZA] Svih 22 modela je sinhronizovano sa bazom!');

        await seedLookupTables();
        console.log('[BAZA] Svi sifarnici su azurirani!');

    } catch (error) {
        console.error('[GRESKA]:', error);
    }
}

startServer();