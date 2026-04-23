'use strict';

require('dotenv').config();

const express = require('express');
const http = require('http');
const cors = require('cors');
const log4js = require('log4js');
const jwt = require('jsonwebtoken');
const bearerToken = require('express-bearer-token');
const { expressjwt: expressJWT } = require('express-jwt');

const _route = require('./src/routes/index');
const _admin = require('./app/Admin');
const _userRegister = require('./app/UserRegister');

const app = express();
const logger = log4js.getLogger('SampleWebApp');
logger.level = 'debug';

const host = process.env.HOST || '0.0.0.0';
const port = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '1h';

///////////////////////////////////////////////////////////////////////////////
//////////////////////////////// MIDDLEWARE ///////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(bearerToken());

app.set('secret', JWT_SECRET);

app.use(
    expressJWT({
        secret: JWT_SECRET,
        algorithms: ['HS256']
    }).unless({
        path: ['/users', '/enrollAdmin']
    })
);

app.use((req, res, next) => {
    logger.debug(`New request for ${req.originalUrl}`);

    if (req.auth) {
        req.username = req.auth.username;
        req.orgname = req.auth.orgName;

        logger.debug(
            `Decoded JWT → username: ${req.username}, org: ${req.orgname}`
        );
    }

    next();
});

///////////////////////////////////////////////////////////////////////////////
//////////////////////////////// START SERVER //////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

const server = http.createServer(app).listen(port, () => {
    logger.info('****************** SERVER STARTED ************************');
    logger.info(`***************  http://${host}:${port}  ******************`);
});

server.timeout = 240000;

///////////////////////////////////////////////////////////////////////////////
/////////////////////////////// REST ENDPOINTS /////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

// Register & Enroll User
app.post('/users', async (req, res) => {
    try {
        const username = req.body.username || 'User';
        const orgName = req.body.orgName || 'Org1';

        const result = await _userRegister.registerUser(username, orgName);

        if (!result || typeof result === 'string') {
            return res.status(400).json({
                success: false,
                message: result || 'User registration failed'
            });
        }

        const token = jwt.sign(
            { username, orgName },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRE }
        );

        return res.status(200).json({
            status: true,
            message: 'User enrolled successfully',
            token
        });

    } catch (error) {
        logger.error(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// Enroll Admin
app.post('/enrollAdmin', async (req, res) => {
    try {
        const result = await _admin.enrollAdmin();

        return res.status(200).json({
            status: true,
            message: 'Admin enrolled successfully',
            data: result
        });

    } catch (error) {
        logger.error(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.use('/api/v1', _route);

module.exports = app;
