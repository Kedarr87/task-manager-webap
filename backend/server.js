const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDb = require("./db/db")

const authRouter = require("./routes/authRoutes")
const taskRouter = require("./routes/taskRoutes")
const userRouter = require("./routes/userRoutes")

dotenv.config()

const PORT = process.env.PORT || 5000

const app = express()


app.use(cors())
app.use(express.json())


connectDb()

app.use("/api/auth", authRouter)
app.use("/api/tasks", taskRouter)
app.use("/api/user", userRouter)

app.get("/", (req, res) => {
    res.send("Backend is running...");
  });

app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`)
})