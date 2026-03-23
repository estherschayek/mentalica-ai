/**
 * Access code validation service.
 * Validates against ACCESS_CODE env variable only - no database.
 */

function validateAccessCode(submittedCode) {
  const expectedCode = process.env.ACCESS_CODE;

  if (!expectedCode) {
    return { valid: false, status: 503 };
  }

  if (!submittedCode || typeof submittedCode !== 'string') {
    return { valid: false, status: 400 };
  }

  const trimmed = submittedCode.trim();
  const valid = trimmed === expectedCode;

  return { valid, status: valid ? 200 : 200 };
}

module.exports = {
  validateAccessCode,
};
