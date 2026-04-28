const express = require("express")
const cors = require("cors")
const { frontendOrigin } = require("./config/env")
const apiRoutes = require("./routes")
const {
  errorHandler,
  notFoundHandler,
} = require("./middlewares/error-handler")

const app = express()

app.use(
  cors({
    origin: frontendOrigin,
  })
)
app.use(express.json({ limit: "1mb" }))

app.use("/api", apiRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

module.exports = app
