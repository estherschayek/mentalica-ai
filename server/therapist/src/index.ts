import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import groupsRouter from "./routes/groups"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/groups", groupsRouter)

// Support both BACKEND_PORT (explicit) and PORT (legacy / existing .env).
const port = Number(process.env.BACKEND_PORT ?? process.env.PORT ?? 4000)

app.listen(port, () => {
  console.log(`[backend] listening on :${port}`)
})

