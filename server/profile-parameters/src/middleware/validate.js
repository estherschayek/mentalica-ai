const { z } = require("zod");

function formatZodError(err) {
  if (err?.flatten) {
    return err.flatten();
  }
  return { formErrors: [], fieldErrors: {} };
}

/** Runs Zod on body, params, and/or query, then replaces req with parsed data. */
function validate({ body, params, query } = {}) {
  if (!body && !params && !query) {
    return (_req, _res, next) => next();
  }

  return (req, res, next) => {
    if (params) {
      const result = params.safeParse(req.params);
      if (!result.success) {
        return res.status(400).json({
          error: "validation_error",
          details: formatZodError(result.error),
        });
      }
      Object.assign(req.params, result.data);
    }
    if (query) {
      const result = query.safeParse(req.query);
      if (!result.success) {
        return res.status(400).json({
          error: "validation_error",
          details: formatZodError(result.error),
        });
      }
      Object.assign(req.query, result.data);
    }
    if (body) {
      const result = body.safeParse(req.body ?? {});
      if (!result.success) {
        return res.status(400).json({
          error: "validation_error",
          details: formatZodError(result.error),
        });
      }
      req.body = result.data;
    }
    next();
  };
}

module.exports = { validate, z };
