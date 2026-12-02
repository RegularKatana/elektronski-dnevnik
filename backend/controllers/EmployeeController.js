const sequelize = require('../configs/databaseConfig');
const Employee = require('../models/Employee');
const User = require('../models/User');
const Role = require('../models/Role');
const School = require('../models/School');
const { hashPassword } = require('../services/hashingService');
const { isValidEmail, isValidPassword, areFieldsPresent } = require('../utils/validator');
const { userRoles } = require('../utils/const');

const VALID_EMPLOYEE_ROLES = [
    userRoles.DIREKTOR,
    userRoles.SEKRETAR,
    userRoles.PEDAGOG,
    userRoles.PROFESOR
];

async function getAllEmployees(req, res) {
    try {
        const whereClause = {};
        if (req.query.schoolId) {
            whereClause.schoolId = req.query.schoolId;
        }

        const employees = await Employee.findAll({
            where: whereClause,
            include: [
                {
                    model: User,
                    attributes: { exclude: ['password'] },
                    include: [{ model: Role }]
                },
                { model: School, attributes: ['schoolId', 'schoolName'] }
            ],
            order: [['employeeId', 'ASC']]
        });
        return res.status(200).json(employees);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju zaposlenika.', error: error.message });
    }
}

async function getEmployeeById(req, res) {
    try {
        const employee = await Employee.findByPk(req.params.id, {
            include: [
                { model: User, attributes: { exclude: ['password'] }, include: [{ model: Role }] },
                { model: School }
            ]
        });
        if (!employee) {
            return res.status(404).json({ message: 'Zaposlenik nije pronadjen.' });
        }
        return res.status(200).json(employee);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju zaposlenika.', error: error.message });
    }
}

async function getEmployeeByUserId(req, res) {
    try {
        const employee = await Employee.findOne({
            where: { userId: req.params.userId },
            include: [
                { model: User, attributes: { exclude: ['password'] }, include: [{ model: Role }] },
                { model: School }
            ]
        });
        if (!employee) {
            return res.status(404).json({ message: 'Profil zaposlenika nije pronadjen.' });
        }
        return res.status(200).json(employee);
    } catch (error) {
        return res.status(500).json({ message: 'Greska pri dohvatanju profila zaposlenika.', error: error.message });
    }
}

async function createEmployee(req, res) {
    const t = await sequelize.transaction();
    try {
        const {
            firstName, lastName, email, password, dateOfBirth, roleId,
            schoolId, phone, address, title, hireDate
        } = req.body;

        if (!areFieldsPresent([firstName, lastName, email, password, dateOfBirth, roleId, schoolId])) {
            await t.rollback();
            return res.status(400).json({ message: 'Sva obavezna polja moraju biti popunjena.' });
        }
        if (!VALID_EMPLOYEE_ROLES.includes(Number(roleId))) {
            await t.rollback();
            return res.status(400).json({ message: 'Neispravna uloga za zaposlenika.' });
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
            roleId: Number(roleId)
        }, { transaction: t });

        const newEmployee = await Employee.create({
            userId: newUser.userId,
            schoolId,
            phone: phone || null,
            address: address || null,
            title: title || null,
            hireDate: hireDate || new Date()
        }, { transaction: t });

        await t.commit();
        return res.status(201).json({
            message: 'Zaposlenik uspjesno kreiran!',
            employee: newEmployee
        });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri kreiranju zaposlenika.', error: error.message });
    }
}

async function updateEmployee(req, res) {
    const t = await sequelize.transaction();
    try {
        const employee = await Employee.findByPk(req.params.id, { include: [User] });
        if (!employee) {
            await t.rollback();
            return res.status(404).json({ message: 'Zaposlenik nije pronadjen.' });
        }

        const { firstName, lastName, email, dateOfBirth, roleId, schoolId, phone, address, title } = req.body;

        await employee.User.update({
            firstName: firstName ?? employee.User.firstName,
            lastName: lastName ?? employee.User.lastName,
            email: email ? email.trim().toLowerCase() : employee.User.email,
            dateOfBirth: dateOfBirth ?? employee.User.dateOfBirth,
            roleId: roleId !== undefined ? Number(roleId) : employee.User.roleId
        }, { transaction: t });

        await employee.update({
            schoolId: schoolId ?? employee.schoolId,
            phone: phone !== undefined ? phone : employee.phone,
            address: address !== undefined ? address : employee.address,
            title: title !== undefined ? title : employee.title
        }, { transaction: t });

        await t.commit();
        return res.status(200).json({ message: 'Zaposlenik uspjesno azuriran!', employee });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri azuriranju zaposlenika.', error: error.message });
    }
}

async function deleteEmployee(req, res) {
    const t = await sequelize.transaction();
    try {
        const employee = await Employee.findByPk(req.params.id);
        if (!employee) {
            await t.rollback();
            return res.status(404).json({ message: 'Zaposlenik nije pronadjen.' });
        }

        const userId = employee.userId;
        await employee.destroy({ transaction: t });
        await User.destroy({ where: { userId }, transaction: t });

        await t.commit();
        return res.status(200).json({ message: 'Zaposlenik uspjesno obrisan.' });
    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: 'Greska pri brisanju zaposlenika.', error: error.message });
    }
}

module.exports = {
    getAllEmployees,
    getEmployeeById,
    getEmployeeByUserId,
    createEmployee,
    updateEmployee,
    deleteEmployee
};