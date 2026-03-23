/**
 * Verify access code routes.
 * Mounted at /api/verify
 */

const express = require('express');
const verifyController = require('../controllers/verifyController');

const router = express.Router();

router.post('/access-code', verifyController.verifyAccessCode);

module.exports = router;
