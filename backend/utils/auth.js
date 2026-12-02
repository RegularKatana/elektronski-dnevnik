const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/User');
const Role = require('../models/Role');
const { comparePassword } = require('../services/hashingService');

function initializePassport() {
    passport.use(new LocalStrategy(
        {
            usernameField: 'email',
            passwordField: 'password'
        },
        async (email, password, done) => {
            try {
                const user = await User.findOne({
                    where: { email: email.trim().toLowerCase() },
                    include: [{ model: Role }]
                });

                if (!user) {
                    return done(null, false, { message: 'Korisnik sa ovim emailom ne postoji.' });
                }

                const isMatch = await comparePassword(password, user.password);
                if (!isMatch) {
                    return done(null, false, { message: 'Pogresna lozinka.' });
                }

                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));

    passport.serializeUser((user, done) => {
        done(null, user.userId);
    });

    passport.deserializeUser(async (userId, done) => {
        try {
            const user = await User.findByPk(userId, {
                include: [{ model: Role }],
                attributes: { exclude: ['password'] }
            });
            done(null, user);
        } catch (error) {
            done(error, null);
        }
    });
}

module.exports = initializePassport;