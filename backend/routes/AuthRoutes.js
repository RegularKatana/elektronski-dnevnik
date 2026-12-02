const express = require('express');
const passport = require('passport');
const router = express.Router();
const User = require('../models/User');
const Role = require('../models/Role');
const { hashPassword } = require('../services/hashingService');
const { isValidEmail, isValidPassword, areFieldsPresent } = require('../utils/validator');
const { userRoles } = require('../utils/const');
const { isSignedIn } = require('../middlewares/checkAuthentication');

// Inicijalno kreiranje prvog Admin naloga (radi samo dok ne postoji nijedan Admin)
router.post('/register-admin', async (req, res) => {
    try {
        const existingAdmin = await User.findOne({ where: { roleId: userRoles.ADMIN } });
        if (existingAdmin) {
            return res.status(403).json({ message: 'Administrator vec postoji u sistemu.' });
        }

        const { firstName, lastName, email, password, dateOfBirth } = req.body;
        if (!areFieldsPresent([firstName, lastName, email, password, dateOfBirth])) {
            return res.status(400).json({ message: 'Sva polja su obavezna.' });
        }
        if (!isValidEmail(email)) {
            return res.status(400).json({ message: 'Neispravan format email adrese.' });
        }
        if (!isValidPassword(password)) {
            return res.status(400).json({ message: 'Lozinka mora imati najmanje 6 karaktera.' });
        }

        const hashedPassword = await hashPassword(password);
        const newAdmin = await User.create({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            dateOfBirth,
            roleId: userRoles.ADMIN
        });

        return res.status(201).json({
            message: 'Admin nalog uspjesno kreiran!',
            user: {
                userId: newAdmin.userId,
                firstName: newAdmin.firstName,
                lastName: newAdmin.lastName,
                email: newAdmin.email,
                roleId: newAdmin.roleId
            }
        });
    } catch (error) {
        return res.status(500).json({ message: 'Greska na serveru.', error: error.message });
    }
});

// Prijava korisnika
router.post('/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return next(err);
        }
        if (!user) {
            return res.status(401).json({ message: info?.message || 'Neuspjesna prijava.' });
        }

        req.logIn(user, async (loginErr) => {
            if (loginErr) {
                return next(loginErr);
            }

            await User.update({ lastOnline: new Date() }, { where: { userId: user.userId } });

            return res.status(200).json({
                message: 'Uspjesna prijava!',
                user: {
                    userId: user.userId,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    roleId: user.roleId,
                    roleName: user.Role ? user.Role.roleName : null
                }
            });
        });
    })(req, res, next);
});

// Provjera trenutno prijavljenog korisnika (poziva React pri ucitavanju stranice)
router.get('/me', isSignedIn, (req, res) => {
    return res.status(200).json({ user: req.user });
});

// Odjava korisnika i brisanje sesije
router.post('/logout', isSignedIn, (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.session.destroy(() => {
            res.clearCookie('connect.sid');
            return res.status(200).json({ message: 'Uspjesno ste se odjavili.' });
        });
    });
});

module.exports = router;