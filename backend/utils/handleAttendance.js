const ClassSession = require('../models/ClassSession');
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');

async function markStudentPresentByQr(userId, qrToken) {
    const session = await ClassSession.findOne({ where: { qrToken, isActive: true } });
    if (!session) {
        return { success: false, status: 400, message: 'QR kod je nevazeci ili je cas vec zavrsen.' };
    }

    const student = await Student.findOne({ where: { userId } });
    if (!student) {
        return { success: false, status: 404, message: 'Profil ucenika nije pronadjen.' };
    }

    if (student.classId !== session.classId) {
        return { success: false, status: 403, message: 'Ne pripadate odjeljenju za koje se odrzava ovaj cas.' };
    }

    const [attendance, created] = await Attendance.findOrCreate({
        where: { classSessionId: session.classSessionId, studentId: student.studentId },
        defaults: { isPresent: true, isExcused: false }
    });

    if (!created && attendance.isPresent) {
        return { success: true, status: 200, message: 'Prisustvo je vec ranije evidentirano.' };
    }

    await attendance.update({ isPresent: true, isExcused: false });
    return { success: true, status: 200, message: 'Prisustvo uspjesno evidentirano putem QR koda!' };
}

module.exports = {
    markStudentPresentByQr
};