const express = require("express")
const { appRouter } = require('./internal/routes/auth_routes')
const LoggingMiddleware = require("./internal/middleware/logger")
const taskRouter = require("./internal/routes/task_routes")

const app = express()
app.use(express.json())
app.use(LoggingMiddleware)

app.get("/", (req, res)=>{
    res.status(200)
    res.json({message: "Server ok"})
})

app.use("/auth", appRouter)
app.use("/tasks", taskRouter)
app.listen(3000, ()=>console.log("App listening on port 3000"))