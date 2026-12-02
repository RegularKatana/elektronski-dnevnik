const Attendance = require('../models/Attendance');
const ClassSession = require('../models/ClassSession');
const Student = require('../models/Student');
const Subject = require('../models/Subject');
const User = require('../models/User');
const { markStudentPresentByQr } = require('../utils/handleAttendance');

async function getAttendance(req, res) {
    try {
        const whereClause = {};
        if (req.query.classSessionId) whereClause.classSessionId = req.query.classSessionId;
        if (req.query.studentId) whereClause.studentId = req.query.studentId;

        const records = await Attendance.findAll({
            where: whereClause,
            include: [
                {
                    model: Student,
                    include: [{ model: User, attributes: ['firstName', 'lastName'] }]
                },
                {
                    model: ClassSession,
                    include: [{ model: Subject }]
                }
            ],
            order: [['attendanceId', 'ASC']]
        });
        return res.status(200).json(records);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju prisustva.', error: error.message });
    }
}

async function scanQrAttendance(req, res) {
    try {
        const { qrToken } = req.body;
        if (!qrToken) {
            return res.status(400).json({ message: 'QR token nije poslan.' });
        }

        const result = await markStudentPresentByQr(req.user.userId, qrToken);
        return res.status(result.status).json({ message: result.message });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri skeniranju QR koda.', error: error.message });
    }
}

async function updateAttendanceManual(req, res) {
    try {
        const { classSessionId, studentId, isPresent, isExcused, note } = req.body;
        if (!classSessionId || !studentId) {
            return res.status(400).json({ message: 'Cas i ucenik su obavezni.' });
        }

        const [record] = await Attendance.findOrCreate({
            where: { classSessionId, studentId },
            defaults: {
                isPresent: Boolean(isPresent),
                isExcused: Boolean(isExcused),
                note: note || null
            }
        });

        await record.update({
            isPresent: isPresent !== undefined ? Boolean(isPresent) : record.isPresent,
            isExcused: isExcused !== undefined ? Boolean(isExcused) : record.isExcused,
            note: note !== undefined ? note : record.note
        });

        return res.status(200).json({ message: 'Evidencija prisustva sacuvana.', attendance: record });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri upisu prisustva.', error: error.message });
    }
}

async function excuseAbsence(req, res) {
    try {
        const record = await Attendance.findByPk(req.params.id);
        if (!record) {
            return res.status(404).json({ message: 'Zapis izostanka nije pronadjen.' });
        }

        await record.update({
            isExcused: true,
            note: req.body.note || record.note || 'Opravdan izostanak'
        });
        return res.status(200).json({ message: 'Izostanak je opravdan.', attendance: record });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri pravdanju izostanka.', error: error.message });
    }
}

module.exports = {
    getAttendance,
    scanQrAttendance,
    updateAttendanceManual,
    excuseAbsence
};