const Subject = require('../models/Subject');
const { areFieldsPresent } = require('../utils/validator');

async function getAllSubjects(req, res) {
    try {
        const subjects = await Subject.findAll({ order: [['subjectId', 'ASC']] });
        return res.status(200).json(subjects);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju predmeta.', error: error.message });
    }
}

async function createSubject(req, res) {
    try {
        const { subjectName } = req.body;
        if (!areFieldsPresent([subjectName])) {
            return res.status(400).json({ message: 'Naziv predmeta je obavezan.' });
        }

        const maxId = await Subject.max('subjectId');
        const nextId = (maxId || 0) + 1;

        const newSubject = await Subject.create({
            subjectId: nextId,
            subjectName: subjectName.trim().toUpperCase()
        });

        return res.status(201).json({ message: 'Predmet uspjesno dodat!', subject: newSubject });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri kreiranju predmeta.', error: error.message });
    }
}

async function deleteSubject(req, res) {
    try {
        const subject = await Subject.findByPk(req.params.id);
        if (!subject) {
            return res.status(404).json({ message: 'Predmet nije pronadjen.' });
        }
        await subject.destroy();
        return res.status(200).json({ message: 'Predmet uspjesno obrisan.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri brisanju predmeta.', error: error.message });
    }
}

module.exports = {
    getAllSubjects,
    createSubject,
    deleteSubject
};