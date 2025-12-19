import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { pool } from "./db.js"
import { messages } from "./store.js"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1")
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ ok: false })
  }
})

app.get("/api/services", (_req, res) => {
  res.json([
    { id: 1, name: "Exploration", description: "Surveying and exploration services" },
    { id: 2, name: "Haulage", description: "Ore transport and logistics" },
    { id: 3, name: "Processing", description: "Crushing and processing solutions" }
  ])
})

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {}
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing fields" })
  }
  try {
    await pool.query(
      "CREATE TABLE IF NOT EXISTS contacts (id SERIAL PRIMARY KEY, name TEXT, email TEXT, message TEXT, created_at TIMESTAMP DEFAULT NOW())"
    )
    await pool.query("INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3)", [name, email, message])
    res.json({ ok: true })
  } catch {
    messages.push({ name, email, message, created_at: new Date().toISOString(), stored: "memory" })
    res.json({ ok: true, stored: "memory" })
  }
})

const port = Number(process.env.PORT) || 5051
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
