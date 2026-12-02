const crypto = require('crypto');
const Cookie = require('../models/Cookie');
const Role = require('../models/Role');
const User = require('../models/User');
const { areFieldsPresent } = require('../utils/validator');

async function getAllCookies(req, res) {
    try {
        const cookies = await Cookie.findAll({
            include: [
                { model: Role },
                { model: User, attributes: ['firstName', 'lastName', 'email'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        return res.status(200).json(cookies);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju tokena.', error: error.message });
    }
}

async function createCookie(req, res) {
    try {
        const { roleId, validHours } = req.body;
        if (!areFieldsPresent([roleId])) {
            return res.status(400).json({ message: 'Uloga za token je obavezna.' });
        }

        const hours = Number(validHours) || 48;
        const expiresAt = new Date(Date.now() + hours * 60 * 60 * 1000);
        const cookieValue = crypto.randomBytes(16).toString('hex');

        const newCookie = await Cookie.create({
            cookieValue,
            roleId: Number(roleId),
            createdByUserId: req.user.userId,
            expiresAt,
            isUsed: false
        });

        return res.status(201).json({ message: 'Registracijski token generisan!', cookie: newCookie });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri generisanju tokena.', error: error.message });
    }
}

async function deleteCookie(req, res) {
    try {
        const cookie = await Cookie.findByPk(req.params.id);
        if (!cookie) {
            return res.status(404).json({ message: 'Token nije pronadjen.' });
        }
        await cookie.destroy();
        return res.status(200).json({ message: 'Token obrisan.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri brisanju tokena.', error: error.message });
    }
}

module.exports = {
    getAllCookies,
    createCookie,
    deleteCookie
};