const School = require('../models/School');
const SchoolType = require('../models/SchoolType');
const SchoolPropertyType = require('../models/SchoolPropertyType');
const { areFieldsPresent } = require('../utils/validator');

async function getAllSchools(req, res) {
    try {
        const schools = await School.findAll({
            include: [
                { model: SchoolType },
                { model: SchoolPropertyType }
            ],
            order: [['schoolId', 'ASC']]
        });
        return res.status(200).json(schools);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju skola.', error: error.message });
    }
}

async function getSchoolLookups(req, res) {
    try {
        const schoolTypes = await SchoolType.findAll({ order: [['schoolTypeId', 'ASC']] });
        const propertyTypes = await SchoolPropertyType.findAll({ order: [['schoolPropertyTypeId', 'ASC']] });
        return res.status(200).json({ schoolTypes, propertyTypes });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju sifarnika skola.', error: error.message });
    }
}

async function getSchoolById(req, res) {
    try {
        const school = await School.findByPk(req.params.id, {
            include: [{ model: SchoolType }, { model: SchoolPropertyType }]
        });
        if (!school) {
            return res.status(404).json({ message: 'Skola nije pronadjena.' });
        }
        return res.status(200).json(school);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju skole.', error: error.message });
    }
}

async function createSchool(req, res) {
    try {
        const { schoolName, schoolAddress, schoolPhone, schoolTypeId, schoolPropertyTypeId } = req.body;
        if (!areFieldsPresent([schoolName, schoolAddress, schoolTypeId, schoolPropertyTypeId])) {
            return res.status(400).json({ message: 'Naziv, adresa, tip i vlasnistvo skole su obavezni.' });
        }

        const newSchool = await School.create({
            schoolName: schoolName.trim(),
            schoolAddress: schoolAddress.trim(),
            schoolPhone: schoolPhone ? schoolPhone.trim() : null,
            schoolTypeId,
            schoolPropertyTypeId
        });

        return res.status(201).json({ message: 'Skola uspjesno kreirana!', school: newSchool });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri kreiranju skole.', error: error.message });
    }
}

async function updateSchool(req, res) {
    try {
        const school = await School.findByPk(req.params.id);
        if (!school) {
            return res.status(404).json({ message: 'Skola nije pronadjena.' });
        }

        const { schoolName, schoolAddress, schoolPhone, schoolTypeId, schoolPropertyTypeId } = req.body;
        await school.update({
            schoolName: schoolName ?? school.schoolName,
            schoolAddress: schoolAddress ?? school.schoolAddress,
            schoolPhone: schoolPhone !== undefined ? schoolPhone : school.schoolPhone,
            schoolTypeId: schoolTypeId ?? school.schoolTypeId,
            schoolPropertyTypeId: schoolPropertyTypeId ?? school.schoolPropertyTypeId
        });

        return res.status(200).json({ message: 'Skola uspjesno azurirana!', school });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri azuriranju skole.', error: error.message });
    }
}

async function deleteSchool(req, res) {
    try {
        const school = await School.findByPk(req.params.id);
        if (!school) {
            return res.status(404).json({ message: 'Skola nije pronadjena.' });
        }
        await school.destroy();
        return res.status(200).json({ message: 'Skola uspjesno obrisana.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri brisanju skole.', error: error.message });
    }
}

module.exports = {
    getAllSchools,
    getSchoolLookups,
    getSchoolById,
    createSchool,
    updateSchool,
    deleteSchool
};