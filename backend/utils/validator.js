function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return typeof email === 'string' && emailRegex.test(email.trim());
}

function isValidPassword(password) {
    return typeof password === 'string' && password.length >= 6;
}

function areFieldsPresent(fields) {
    return fields.every(field => field !== undefined && field !== null && String(field).trim() !== '');
}

module.exports = {
    isValidEmail,
    isValidPassword,
    areFieldsPresent
};