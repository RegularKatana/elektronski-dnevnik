const Class = require('../models/Class');
const School = require('../models/School');
const Subdivision = require('../models/Subdivision');
const Student = require('../models/Student');
const User = require('../models/User');
const { areFieldsPresent } = require('../utils/validator');

async function getAllClasses(req, res) {
    try {
        const whereClause = {};
        if (req.query.schoolId) {
            whereClause.schoolId = req.query.schoolId;
        }

        const classes = await Class.findAll({
            where: whereClause,
            include: [
                { model: School, attributes: ['schoolId', 'schoolName'] },
                { model: Subdivision }
            ],
            order: [['classId', 'ASC']]
        });
        return res.status(200).json(classes);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju odjeljenja.', error: error.message });
    }
}

async function getSubdivisions(req, res) {
    try {
        const subdivisions = await Subdivision.findAll({ order: [['subdivisionId', 'ASC']] });
        return res.status(200).json(subdivisions);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju smjerova.', error: error.message });
    }
}

async function getClassById(req, res) {
    try {
        const classItem = await Class.findByPk(req.params.id, {
            include: [
                { model: School },
                { model: Subdivision },
                {
                    model: Student,
                    include: [{ model: User, attributes: { exclude: ['password'] } }]
                }
            ]
        });
        if (!classItem) {
            return res.status(404).json({ message: 'Odjeljenje nije pronadjeno.' });
        }
        return res.status(200).json(classItem);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju odjeljenja.', error: error.message });
    }
}

async function createClass(req, res) {
    try {
        const { className, schoolYear, schoolId, subdivisionId } = req.body;
        if (!areFieldsPresent([className, schoolYear, schoolId, subdivisionId])) {
            return res.status(400).json({ message: 'Naziv odjeljenja, skolska godina, skola i smjer su obavezni.' });
        }

        const newClass = await Class.create({
            className: className.trim(),
            schoolYear: schoolYear.trim(),
            schoolId,
            subdivisionId
        });

        return res.status(201).json({ message: 'Odjeljenje uspjesno kreirano!', class: newClass });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri kreiranju odjeljenja.', error: error.message });
    }
}

async function updateClass(req, res) {
    try {
        const classItem = await Class.findByPk(req.params.id);
        if (!classItem) {
            return res.status(404).json({ message: 'Odjeljenje nije pronadjeno.' });
        }

        const { className, schoolYear, schoolId, subdivisionId } = req.body;
        await classItem.update({
            className: className ?? classItem.className,
            schoolYear: schoolYear ?? classItem.schoolYear,
            schoolId: schoolId ?? classItem.schoolId,
            subdivisionId: subdivisionId ?? classItem.subdivisionId
        });

        return res.status(200).json({ message: 'Odjeljenje uspjesno azurirano!', class: classItem });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri azuriranju odjeljenja.', error: error.message });
    }
}

async function deleteClass(req, res) {
    try {
        const classItem = await Class.findByPk(req.params.id);
        if (!classItem) {
            return res.status(404).json({ message: 'Odjeljenje nije pronadjeno.' });
        }
        await classItem.destroy();
        return res.status(200).json({ message: 'Odjeljenje uspjesno obrisano.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri brisanju odjeljenja.', error: error.message });
    }
}

module.exports = {
    getAllClasses,
    getSubdivisions,
    getClassById,
    createClass,
    updateClass,
    deleteClass
};