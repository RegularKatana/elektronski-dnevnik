const cron = require('node-cron');
const { Op } = require('sequelize');
const ClassSession = require('../models/ClassSession');
const Cookie = require('../models/Cookie');

function startCronJobs() {
    cron.schedule('*/30 * * * *', async () => {
        try {
            const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
            await ClassSession.update(
                { isActive: false },
                { where: { isActive: true, sessionDate: { [Op.lt]: twoHoursAgo } } }
            );

            await Cookie.destroy({
                where: { expiresAt: { [Op.lt]: new Date() } }
            });
        } catch (error) {
            console.error('[CRON GRESKA]:', error.message);
        }
    });
    console.log('[CRON] Pozadinska automatizacija pokrenuta.');
}

module.exports = { startCronJobs };