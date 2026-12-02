const EmployeeSubject = require('../models/EmployeeSubject');
const ClassSubject = require('../models/ClassSubject');
const Employee = require('../models/Employee');
const Subject = require('../models/Subject');
const Class = require('../models/Class');
const User = require('../models/User');
const { areFieldsPresent } = require('../utils/validator');

async function getAllEmployeeSubjects(req, res) {
    try {
        const whereClause = {};
        if (req.query.employeeId) whereClause.employeeId = req.query.employeeId;
        if (req.query.subjectId) whereClause.subjectId = req.query.subjectId;

        const assignments = await EmployeeSubject.findAll({
            where: whereClause,
            include: [
                {
                    model: Employee,
                    include: [{ model: User, attributes: ['firstName', 'lastName', 'email'] }]
                },
                { model: Subject }
            ],
            order: [['employeeSubjectId', 'ASC']]
        });
        return res.status(200).json(assignments);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju predmeta profesora.', error: error.message });
    }
}

async function assignSubjectToEmployee(req, res) {
    try {
        const { employeeId, subjectId } = req.body;
        if (!areFieldsPresent([employeeId, subjectId])) {
            return res.status(400).json({ message: 'Zaposlenik i predmet su obavezni.' });
        }

        const [assignment, created] = await EmployeeSubject.findOrCreate({
            where: { employeeId, subjectId }
        });

        return res.status(created ? 201 : 200).json({
            message: created ? 'Predmet dodijeljen profesoru!' : 'Profesor vec predaje ovaj predmet.',
            assignment
        });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dodjeli predmeta.', error: error.message });
    }
}

async function removeSubjectFromEmployee(req, res) {
    try {
        const assignment = await EmployeeSubject.findByPk(req.params.id);
        if (!assignment) {
            return res.status(404).json({ message: 'Dodjela predmeta nije pronadjena.' });
        }
        await assignment.destroy();
        return res.status(200).json({ message: 'Predmet uklonjen profesoru.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri uklanjanju predmeta.', error: error.message });
    }
}

// Dodjela predmeta odjeljenju (ClassSubject)
async function getClassSubjects(req, res) {
    try {
        const whereClause = {};
        if (req.query.classId) whereClause.classId = req.query.classId;

        const list = await ClassSubject.findAll({
            where: whereClause,
            include: [{ model: Class }, { model: Subject }]
        });
        return res.status(200).json(list);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju predmeta odjeljenja.', error: error.message });
    }
}

async function assignSubjectToClass(req, res) {
    try {
        const { classId, subjectId } = req.body;
        if (!areFieldsPresent([classId, subjectId])) {
            return res.status(400).json({ message: 'Odjeljenje i predmet su obavezni.' });
        }
        const [item, created] = await ClassSubject.findOrCreate({ where: { classId, subjectId } });
        return res.status(created ? 201 : 200).json({ message: 'Predmet povezan sa odjeljenjem.', classSubject: item });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri povezivanju predmeta i odjeljenja.', error: error.message });
    }
}

module.exports = {
    getAllEmployeeSubjects,
    assignSubjectToEmployee,
    removeSubjectFromEmployee,
    getClassSubjects,
    assignSubjectToClass
};