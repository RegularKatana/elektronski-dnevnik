const sequelize = require('../configs/databaseConfig');
const Parent = require('../models/Parent');
const User = require('../models/User');
const Student = require('../models/Student');
const Class = require('../models/Class');
const { hashPassword } = require('../services/hashingService');
const { isValidEmail, isValidPassword, areFieldsPresent } = require('../utils/validator');
const { userRoles } = require('../utils/const');

async function getAllParents(req, res) {
    try {
        const parents = await Parent.findAll({
            include: [
                { model: User, attributes: { exclude: ['password'] } },
                {
                    model: Student,
                    include: [
                        { model: User, attributes: ['firstName', 'lastName'] },
                        { model: Class, attributes: ['classId', 'className'] }
                    ]
                }
            ],
            order: [['parentId', 'ASC']]
        });
        return res.status(200).json(parents);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju roditelja.', error: error.message });
    }
}

async function getParentById(req, res) {
    try {
        const parent = await Parent.findByPk(req.params.id, {
            include: [
                { model: User, attributes: { exclude: ['password'] } },
                {
                    model: Student,
                    include: [
                        { model: User, attributes: { exclude: ['password'] } },
                        { model: Class }
                    ]
                }
            ]
        });
        if (!parent) {
            return res.status(404).json({ message: 'Roditelj nije pronadjen.' });
        }
        return res.status(200).json(parent);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju roditelja.', error: error.message });
    }
}

async function getParentByUserId(req, res) {
    try {
        const parent = await Parent.findOne({
            where: { userId: req.params.userId },
            include: [
                { model: User, attributes: { exclude: ['password'] } },
                {
                    model: Student,
                    include: [
                        { model: User, attributes: { exclude: ['password'] } },
                        { model: Class }
                    ]
                }
            ]
        });
        if (!parent) {
            return res.status(404).json({ message: 'Profil roditelja nije pronadjen.' });
        }
        return res.status(200).json(parent);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju profila roditelja.', error: error.message });
    }
}

async function createParent(req, res) {
    const t = await sequelize.transaction();
    try {
        const { firstName, lastName, email, password, dateOfBirth, phone, address, occupation } = req.body;

        if (!areFieldsPresent([firstName, lastName, email, password, dateOfBirth])) {
            await t.rollback();
            return res.status(400).json({ message: 'Ime, prezime, email, lozinka i datum rodjenja su obavezni.' });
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
            roleId: userRoles.RODITELJ
        }, { transaction: t });

        const newParent = await Parent.create({
            userId: newUser.userId,
            phone: phone || null,
            address: address || null,
            occupation: occupation || null
        }, { transaction: t });

        await t.commit();
        return res.status(201).json({
            message: 'Roditelj uspjesno kreiran!',
            parent: newParent
        });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri kreiranju roditelja.', error: error.message });
    }
}

async function updateParent(req, res) {
    const t = await sequelize.transaction();
    try {
        const parent = await Parent.findByPk(req.params.id, { include: [User] });
        if (!parent) {
            await t.rollback();
            return res.status(404).json({ message: 'Roditelj nije pronadjen.' });
        }

        const { firstName, lastName, email, dateOfBirth, phone, address, occupation } = req.body;

        await parent.User.update({
            firstName: firstName ?? parent.User.firstName,
            lastName: lastName ?? parent.User.lastName,
            email: email ? email.trim().toLowerCase() : parent.User.email,
            dateOfBirth: dateOfBirth ?? parent.User.dateOfBirth
        }, { transaction: t });

        await parent.update({
            phone: phone !== undefined ? phone : parent.phone,
            address: address !== undefined ? address : parent.address,
            occupation: occupation !== undefined ? occupation : parent.occupation
        }, { transaction: t });

        await t.commit();
        return res.status(200).json({ message: 'Roditelj uspjesno azuriran!', parent });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri azuriranju roditelja.', error: error.message });
    }
}

async function deleteParent(req, res) {
    const t = await sequelize.transaction();
    try {
        const parent = await Parent.findByPk(req.params.id);
        if (!parent) {
            await t.rollback();
            return res.status(404).json({ message: 'Roditelj nije pronadjen.' });
        }

        const userId = parent.userId;
        await parent.destroy({ transaction: t });
        await User.destroy({ where: { userId }, transaction: t });

        await t.commit();
        return res.status(200).json({ message: 'Roditelj uspjesno obrisan.' });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri brisanju roditelja.', error: error.message });
    }
}

module.exports = {
    getAllParents,
    getParentById,
    getParentByUserId,
    createParent,
    updateParent,
    deleteParent
};