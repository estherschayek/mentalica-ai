const express = require("express")
const promptRoutes = require("./prompt.routes")

const router = express.Router()

router.get("/health", (req, res) => {
  res.json({ ok: true })
})

router.use("/", promptRoutes)

module.exports = router
