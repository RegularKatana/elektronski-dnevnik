const sequelize = require('./configs/databaseConfig');
const Role = require('./models/Role');
const User = require('./models/User');
const { userRoles } = require('./utils/const');
require('dotenv').config();

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('[BAZA] Uspjesno povezano sa Supabase PostgreSQL bazom!');

        // Kreira tabele u bazi ako ne postoje (prvo Role, pa User zbog stranog kljuca)
        await sequelize.sync({ alter: true });
        console.log('[BAZA] Tabele Role i User su sinhronizovane!');

        // Automatski upisuje sve uloge iz utils/const.js u tabelu Role
        for (const [roleName, roleId] of Object.entries(userRoles)) {
            await Role.upsert({ roleId, roleName });
        }
        console.log('[BAZA] Uloge iz const.js su uspjesno upisane!');

    } catch (error) {
        console.error('[GRESKA]:', error);
    }
}

startServer();