const sequelize = require('../configs/databaseConfig');
const Student = require('../models/Student');
const User = require('../models/User');
const School = require('../models/School');
const Class = require('../models/Class');
const Parent = require('../models/Parent');
const Conduct = require('../models/Conduct');
const { hashPassword } = require('../services/hashingService');
const { isValidEmail, isValidPassword, areFieldsPresent } = require('../utils/validator');
const { userRoles, studentConduct } = require('../utils/const');

async function getAllStudents(req, res) {
    try {
        const whereClause = {};
        if (req.query.classId) {
            whereClause.classId = req.query.classId;
        }
        if (req.query.schoolId) {
            whereClause.schoolId = req.query.schoolId;
        }

        const students = await Student.findAll({
            where: whereClause,
            include: [
                { model: User, attributes: { exclude: ['password'] } },
                { model: School, attributes: ['schoolId', 'schoolName'] },
                { model: Class, attributes: ['classId', 'className', 'schoolYear'] },
                { model: Parent, include: [{ model: User, attributes: ['firstName', 'lastName', 'email'] }] },
                { model: Conduct }
            ],
            order: [['studentId', 'ASC']]
        });
        return res.status(200).json(students);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju ucenika.', error: error.message });
    }
}

async function getStudentById(req, res) {
    try {
        const student = await Student.findByPk(req.params.id, {
            include: [
                { model: User, attributes: { exclude: ['password'] } },
                { model: School },
                { model: Class },
                { model: Parent, include: [{ model: User, attributes: ['firstName', 'lastName', 'email'] }] },
                { model: Conduct }
            ]
        });
        if (!student) {
            return res.status(404).json({ message: 'Ucenik nije pronadjen.' });
        }
        return res.status(200).json(student);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju ucenika.', error: error.message });
    }
}

async function getStudentByUserId(req, res) {
    try {
        const student = await Student.findOne({
            where: { userId: req.params.userId },
            include: [
                { model: User, attributes: { exclude: ['password'] } },
                { model: School },
                { model: Class },
                { model: Parent, include: [{ model: User, attributes: ['firstName', 'lastName', 'email'] }] },
                { model: Conduct }
            ]
        });
        if (!student) {
            return res.status(404).json({ message: 'Profil ucenika nije pronadjen.' });
        }
        return res.status(200).json(student);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju profila ucenika.', error: error.message });
    }
}

async function createStudent(req, res) {
    const t = await sequelize.transaction();
    try {
        const {
            firstName, lastName, email, password, dateOfBirth,
            schoolId, classId, parentId, conductId, studentNumber
        } = req.body;

        if (!areFieldsPresent([firstName, lastName, email, password, dateOfBirth, schoolId, classId, parentId])) {
            await t.rollback();
            return res.status(400).json({ message: 'Sva obavezna polja moraju biti popunjena.' });
        }
        if (!isValidEmail(email)) {
            await t.rollback();
            return res.status(400).json({ message: 'Neispravan format email adrese.' });
        }
        if (!isValidPassword(password)) {
            await t.rollback();
            return res.status(400).json({ message: 'Lozinka mora imati najmanje 6 karaktera.' });
        }

        const hashedPassword = await hashPassword(password);
        const newUser = await User.create({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            dateOfBirth,
            roleId: userRoles.UCENIK
        }, { transaction: t });

        const newStudent = await Student.create({
            userId: newUser.userId,
            schoolId,
            classId,
            parentId,
            conductId: conductId || studentConduct.PRIMJERNO,
            studentNumber: studentNumber || null
        }, { transaction: t });

        await t.commit();
        return res.status(201).json({
            message: 'Ucenik uspjesno kreiran!',
            student: newStudent
        });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri kreiranju ucenika.', error: error.message });
    }
}

async function updateStudent(req, res) {
    const t = await sequelize.transaction();
    try {
        const student = await Student.findByPk(req.params.id, { include: [User] });
        if (!student) {
            await t.rollback();
            return res.status(404).json({ message: 'Ucenik nije pronadjen.' });
        }

        const {
            firstName, lastName, email, dateOfBirth,
            schoolId, classId, parentId, conductId, studentNumber
        } = req.body;

        await student.User.update({
            firstName: firstName ?? student.User.firstName,
            lastName: lastName ?? student.User.lastName,
            email: email ? email.trim().toLowerCase() : student.User.email,
            dateOfBirth: dateOfBirth ?? student.User.dateOfBirth
        }, { transaction: t });

        await student.update({
            schoolId: schoolId ?? student.schoolId,
            classId: classId ?? student.classId,
            parentId: parentId ?? student.parentId,
            conductId: conductId ?? student.conductId,
            studentNumber: studentNumber !== undefined ? studentNumber : student.studentNumber
        }, { transaction: t });

        await t.commit();
        return res.status(200).json({ message: 'Ucenik uspjesno azuriran!', student });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri azuriranju ucenika.', error: error.message });
    }
}

async function deleteStudent(req, res) {
    const t = await sequelize.transaction();
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) {
            await t.rollback();
            return res.status(404).json({ message: 'Ucenik nije pronadjen.' });
        }

        const userId = student.userId;
        await student.destroy({ transaction: t });
        await User.destroy({ where: { userId }, transaction: t });

        await t.commit();
        return res.status(200).json({ message: 'Ucenik uspjesno obrisan.' });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri brisanju ucenika.', error: error.message });
    }
}

module.exports = {
    getAllStudents,
    getStudentById,
    getStudentByUserId,
    createStudent,
    updateStudent,
    deleteStudent
};