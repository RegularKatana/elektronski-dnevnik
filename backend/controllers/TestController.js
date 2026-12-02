const Test = require('../models/Test');
const Student = require('../models/Student');
const Subject = require('../models/Subject');
const Grade = require('../models/Grade');
const TestCategory = require('../models/TestCategory');
const Employee = require('../models/Employee');
const User = require('../models/User');
const { areFieldsPresent } = require('../utils/validator');

async function getAllTests(req, res) {
    try {
        const whereClause = {};
        if (req.query.studentId) whereClause.studentId = req.query.studentId;
        if (req.query.subjectId) whereClause.subjectId = req.query.subjectId;
        if (req.query.employeeId) whereClause.employeeId = req.query.employeeId;

        const tests = await Test.findAll({
            where: whereClause,
            include: [
                { model: Student, include: [{ model: User, attributes: ['firstName', 'lastName'] }] },
                { model: Subject },
                { model: Grade },
                { model: TestCategory },
                { model: Employee, include: [{ model: User, attributes: ['firstName', 'lastName'] }] }
            ],
            order: [['testDate', 'DESC']]
        });
        return res.status(200).json(tests);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju ocjena.', error: error.message });
    }
}

async function getTestLookups(req, res) {
    try {
        const grades = await Grade.findAll({ order: [['gradeId', 'ASC']] });
        const categories = await TestCategory.findAll({ order: [['testCategoryId', 'ASC']] });
        return res.status(200).json({ grades, categories });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju sifarnika ocjena.', error: error.message });
    }
}

async function createTest(req, res) {
    try {
        const { studentId, subjectId, gradeId, testCategoryId, employeeId, testDate, comment } = req.body;
        if (!areFieldsPresent([studentId, subjectId, gradeId, testCategoryId])) {
            return res.status(400).json({ message: 'Ucenik, predmet, ocjena i kategorija su obavezni.' });
        }

        const newTest = await Test.create({
            studentId,
            subjectId,
            gradeId,
            testCategoryId,
            employeeId: employeeId || null,
            testDate: testDate || new Date(),
            comment: comment ? comment.trim() : null
        });

        return res.status(201).json({ message: 'Ocjena uspjesno upisana!', test: newTest });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri upisu ocjene.', error: error.message });
    }
}

async function updateTest(req, res) {
    try {
        const test = await Test.findByPk(req.params.id);
        if (!test) {
            return res.status(404).json({ message: 'Ocjena nije pronadjena.' });
        }

        const { gradeId, testCategoryId, comment } = req.body;
        await test.update({
            gradeId: gradeId ?? test.gradeId,
            testCategoryId: testCategoryId ?? test.testCategoryId,
            comment: comment !== undefined ? comment : test.comment
        });

        return res.status(200).json({ message: 'Ocjena azurirana.', test });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri azuriranju ocjene.', error: error.message });
    }
}

async function deleteTest(req, res) {
    try {
        const test = await Test.findByPk(req.params.id);
        if (!test) {
            return res.status(404).json({ message: 'Ocjena nije pronadjena.' });
        }
        await test.destroy();
        return res.status(200).json({ message: 'Ocjena uspjesno obrisana.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri brisanju ocjene.', error: error.message });
    }
}

module.exports = {
    getAllTests,
    getTestLookups,
    createTest,
    updateTest,
    deleteTest
};