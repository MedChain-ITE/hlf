'use strict';

const path = require('path');
require('dotenv').config();

/**
 * Determine target network (dev, test, prod)
 */
const env = process.env.TARGET_NETWORK || '';

const connectionProfile = env
    ? `connection-${env}.json`
    : 'connection.json';

module.exports = {
    channelName: process.env.CHANNEL_NAME || 'mychannel',
    chaincodeName: process.env.CHAINCODE_NAME || 'fabcar',

    org: process.env.ORG_NAME || 'Org1',

    connectionProfilePath: path.resolve(
        __dirname,
        'artifacts',
        connectionProfile
    ),

    walletPath: path.resolve(
        __dirname,
        'wallet'
    )
};
