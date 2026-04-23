'use strict';

const { Gateway, Wallets } = require('fabric-network');
const FabricCAServices = require('fabric-ca-client');
const fs = require('fs');
const path = require('path');
const log4js = require('log4js');

const logger = log4js.getLogger('Helper');
logger.level = 'debug';

/**
 * Connect to Fabric network using Gateway API
 * @param {string} org - organization name (ex: Org1)
 * @param {string} username - enrolled user identity
 */
async function getGatewayForOrg(org, username) {
    try {
        logger.debug(`Connecting to network for ${org} as ${username}`);

        // Load connection profile
        const ccpPath = path.resolve(
            __dirname,
            `../connection-profile/connection-${org}.json`
        );

        const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));

        // Setup wallet
        const walletPath = path.join(__dirname, `../wallet/${org}`);
        const wallet = await Wallets.newFileSystemWallet(walletPath);

        const identity = await wallet.get(username);
        if (!identity) {
            throw new Error(`Identity ${username} not found in wallet`);
        }

        // Create gateway connection
        const gateway = new Gateway();

        await gateway.connect(ccp, {
            wallet,
            identity: username,
            discovery: { enabled: true, asLocalhost: false }
        });

        logger.debug(`Gateway connected for ${username}`);

        return gateway;

    } catch (error) {
        logger.error(`Failed to connect: ${error.message}`);
        throw error;
    }
}

/**
 * Enroll admin (if not exists)
 */
async function enrollAdmin(org) {
    try {
        const ccpPath = path.resolve(
            __dirname,
            `../connection-profile/connection-${org}.json`
        );
        const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));

        const caInfo = ccp.certificateAuthorities[Object.keys(ccp.certificateAuthorities)[0]];
        const ca = new FabricCAServices(caInfo.url);

        const walletPath = path.join(__dirname, `../wallet/${org}`);
        const wallet = await Wallets.newFileSystemWallet(walletPath);

        const identity = await wallet.get('admin');
        if (identity) {
            logger.debug('Admin already enrolled');
            return;
        }

        const enrollment = await ca.enroll({
            enrollmentID: 'admin',
            enrollmentSecret: 'adminpw'
        });

        const x509Identity = {
            credentials: {
                certificate: enrollment.certificate,
                privateKey: enrollment.key.toBytes(),
            },
            mspId: ccp.organizations[org].mspid,
            type: 'X.509',
        };

        await wallet.put('admin', x509Identity);
        logger.debug('Admin enrolled successfully');

    } catch (error) {
        logger.error(`Enroll admin failed: ${error.message}`);
        throw error;
    }
}

function getLogger(moduleName) {
    const logger = log4js.getLogger(moduleName);
    logger.level = 'debug';
    return logger;
}

module.exports = {
    getGatewayForOrg,
    enrollAdmin,
    getLogger
};
