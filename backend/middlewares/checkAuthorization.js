const { userRoles } = require('../utils/const');
const checkUserRole = require('./checkUserRole');

const isAdmin = checkUserRole([userRoles.ADMIN]);

const isManagementEmployeeOrAdmin = checkUserRole([
    userRoles.ADMIN,
    userRoles.DIREKTOR,
    userRoles.SEKRETAR,
    userRoles.PEDAGOG
]);

const isProfessorOrAdmin = checkUserRole([
    userRoles.ADMIN,
    userRoles.PROFESOR
]);

const isSchoolStaffOrAdmin = checkUserRole([
    userRoles.ADMIN,
    userRoles.DIREKTOR,
    userRoles.SEKRETAR,
    userRoles.PEDAGOG,
    userRoles.PROFESOR
]);

const isStudentOrAdmin = checkUserRole([
    userRoles.ADMIN,
    userRoles.UCENIK
]);

const isParentOrAdmin = checkUserRole([
    userRoles.ADMIN,
    userRoles.RODITELJ
]);

module.exports = {
    isAdmin,
    isManagementEmployeeOrAdmin,
    isProfessorOrAdmin,
    isSchoolStaffOrAdmin,
    isStudentOrAdmin,
    isParentOrAdmin
};