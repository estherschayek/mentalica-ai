/**
 * Verify access code controller.
 * Handles request/response and cookie setting.
 */

const accessService = require('../services/accessService');

const ACCESS_VERIFIED_COOKIE = 'mentalica_access_verified';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function verifyAccessCode(req, res) {
  const submittedCode = req.body?.code;
  const { valid, status } = accessService.validateAccessCode(submittedCode);

  if (status === 503) {
    return res.status(503).json({ success: false });
  }

  if (status === 400) {
    return res.status(400).json({ success: false });
  }

  if (valid) {
    res.cookie(ACCESS_VERIFIED_COOKIE, 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: COOKIE_MAX_AGE * 1000,
      path: '/',
    });
  }

  return res.json({ success: valid });
}

module.exports = {
  verifyAccessCode,
};
