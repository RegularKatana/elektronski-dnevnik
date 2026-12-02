const EmployeeClass = require('../models/EmployeeClass');
const Employee = require('../models/Employee');
const Class = require('../models/Class');
const User = require('../models/User');
const { areFieldsPresent } = require('../utils/validator');

async function getAllEmployeeClasses(req, res) {
    try {
        const whereClause = {};
        if (req.query.employeeId) whereClause.employeeId = req.query.employeeId;
        if (req.query.classId) whereClause.classId = req.query.classId;

        const assignments = await EmployeeClass.findAll({
            where: whereClause,
            include: [
                {
                    model: Employee,
                    include: [{ model: User, attributes: ['firstName', 'lastName', 'email'] }]
                },
                { model: Class }
            ],
            order: [['employeeClassId', 'ASC']]
        });
        return res.status(200).json(assignments);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju dodjela odjeljenja.', error: error.message });
    }
}

async function assignEmployeeToClass(req, res) {
    try {
        const { employeeId, classId, isHomeroomTeacher } = req.body;
        if (!areFieldsPresent([employeeId, classId])) {
            return res.status(400).json({ message: 'Zaposlenik i odjeljenje su obavezni.' });
        }

        const existing = await EmployeeClass.findOne({ where: { employeeId, classId } });
        if (existing) {
            await existing.update({ isHomeroomTeacher: Boolean(isHomeroomTeacher) });
            return res.status(200).json({ message: 'Dodjela odjeljenja azurirana.', assignment: existing });
        }

        const assignment = await EmployeeClass.create({
            employeeId,
            classId,
            isHomeroomTeacher: Boolean(isHomeroomTeacher)
        });
        return res.status(201).json({ message: 'Profesor uspjesno dodijeljen odjeljenju!', assignment });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dodjeli odjeljenja.', error: error.message });
    }
}

async function removeEmployeeFromClass(req, res) {
    try {
        const assignment = await EmployeeClass.findByPk(req.params.id);
        if (!assignment) {
            return res.status(404).json({ message: 'Dodjela nije pronadjena.' });
        }
        await assignment.destroy();
        return res.status(200).json({ message: 'Dodjela odjeljenja uklonjena.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri brisanju dodjele.', error: error.message });
    }
}

module.exports = {
    getAllEmployeeClasses,
    assignEmployeeToClass,
    removeEmployeeFromClass
};
