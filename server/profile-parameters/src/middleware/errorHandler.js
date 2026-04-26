/** Single Express error handler. Prisma P2025 = record not found. */
function errorHandler(err, _req, res, _next) {
  if (res.headersSent) {
    return;
  }

  console.error(err);

  if (err?.code === "P2025") {
    return res.status(404).json({ error: "not_found", message: "Record not found" });
  }

  return res.status(500).json({
    error: "internal_server_error",
    message: err?.message || "Internal Server Error",
  });
}

module.exports = { errorHandler };
