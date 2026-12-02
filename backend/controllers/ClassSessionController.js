const sequelize = require('../configs/databaseConfig');
const ClassSession = require('../models/ClassSession');
const Employee = require('../models/Employee');
const Class = require('../models/Class');
const Subject = require('../models/Subject');
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');
const User = require('../models/User');
const { generateSessionToken, generateQrCodeDataUrl } = require('../services/qrCodeGenerator');
const { areFieldsPresent } = require('../utils/validator');

async function getAllClassSessions(req, res) {
    try {
        const whereClause = {};
        if (req.query.employeeId) whereClause.employeeId = req.query.employeeId;
        if (req.query.classId) whereClause.classId = req.query.classId;
        if (req.query.subjectId) whereClause.subjectId = req.query.subjectId;

        const sessions = await ClassSession.findAll({
            where: whereClause,
            include: [
                { model: Employee, include: [{ model: User, attributes: ['firstName', 'lastName'] }] },
                { model: Class },
                { model: Subject }
            ],
            order: [['sessionDate', 'DESC']]
        });
        return res.status(200).json(sessions);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju casova.', error: error.message });
    }
}

async function createClassSession(req, res) {
    const t = await sequelize.transaction();
    try {
        const { employeeId, classId, subjectId, topic, lessonNumber } = req.body;
        if (!areFieldsPresent([employeeId, classId, subjectId, topic, lessonNumber])) {
            await t.rollback();
            return res.status(400).json({ message: 'Sva polja za otvaranje casa su obavezna.' });
        }

        const qrToken = generateSessionToken();
        const newSession = await ClassSession.create({
            employeeId,
            classId,
            subjectId,
            topic: topic.trim(),
            lessonNumber: Number(lessonNumber),
            sessionDate: new Date(),
            qrToken,
            isActive: true
        }, { transaction: t });

        // Kreiraj pocetnu listu prisustva za sve ucenike odjeljenja
        const students = await Student.findAll({ where: { classId }, transaction: t });
        if (students.length > 0) {
            const attendanceRows = students.map(s => ({
                classSessionId: newSession.classSessionId,
                studentId: s.studentId,
                isPresent: false,
                isExcused: false
            }));
            await Attendance.bulkCreate(attendanceRows, { transaction: t });
        }

        await t.commit();

        const qrCodeImage = await generateQrCodeDataUrl(qrToken);
        return res.status(201).json({
            message: 'Cas uspjesno otvoren!',
            session: newSession,
            qrCodeImage
        });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri otvaranju casa.', error: error.message });
    }
}

async function closeClassSession(req, res) {
    try {
        const session = await ClassSession.findByPk(req.params.id);
        if (!session) {
            return res.status(404).json({ message: 'Cas nije pronadjen.' });
        }
        await session.update({ isActive: false });
        return res.status(200).json({ message: 'Cas je zakljucan.', session });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri zatvaranju casa.', error: error.message });
    }
}

module.exports = {
    getAllClassSessions,
    createClassSession,
    closeClassSession
};