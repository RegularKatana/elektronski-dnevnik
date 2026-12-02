const User = require('../models/User');
const Role = require('../models/Role');
const { hashPassword } = require('../services/hashingService');
const { isValidEmail, isValidPassword } = require('../utils/validator');

async function getAllUsers(req, res) {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            include: [{ model: Role }],
            order: [['userId', 'ASC']]
        });
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju korisnika.', error: error.message });
    }
}

async function getUserById(req, res) {
    try {
        const user = await User.findByPk(req.params.id, {
            attributes: { exclude: ['password'] },
            include: [{ model: Role }]
        });
        if (!user) {
            return res.status(404).json({ message: 'Korisnik nije pronadjen.' });
        }
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju korisnika.', error: error.message });
    }
}

async function updateUser(req, res) {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Korisnik nije pronadjen.' });
        }

        const { firstName, lastName, email, password, dateOfBirth, userImagePath } = req.body;
        const updates = {
            firstName: firstName ? firstName.trim() : user.firstName,
            lastName: lastName ? lastName.trim() : user.lastName,
            dateOfBirth: dateOfBirth ?? user.dateOfBirth,
            userImagePath: userImagePath !== undefined ? userImagePath : user.userImagePath
        };

        if (email) {
            if (!isValidEmail(email)) {
                return res.status(400).json({ message: 'Neispravan format email adrese.' });
            }
            updates.email = email.trim().toLowerCase();
        }

        if (password) {
            if (!isValidPassword(password)) {
                return res.status(400).json({ message: 'Nova lozinka mora imati najmanje 6 karaktera.' });
            }
            updates.password = await hashPassword(password);
        }

        await user.update(updates);
        return res.status(200).json({ message: 'Podaci korisnika azurirani.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri azuriranju korisnika.', error: error.message });
    }
}

async function deleteUser(req, res) {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Korisnik nije pronadjen.' });
        }
        await user.destroy();
        return res.status(200).json({ message: 'Korisnik uspjesno obrisan.' });
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri brisanju korisnika.', error: error.message });
    }
}

module.exports = {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};