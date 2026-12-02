const crypto = require('crypto');
const QRCode = require('qrcode');

function generateSessionToken() {
    return crypto.randomBytes(24).toString('hex');
}

async function generateQrCodeDataUrl(payloadText) {
    return await QRCode.toDataURL(payloadText, {
        width: 300,
        margin: 2
    });
}

module.exports = {
    generateSessionToken,
    generateQrCodeDataUrl
};