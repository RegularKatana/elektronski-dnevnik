function isSignedIn(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    return res.status(401).json({ message: 'Niste prijavljeni. Molimo prijavite se.' });
}

module.exports = { isSignedIn };