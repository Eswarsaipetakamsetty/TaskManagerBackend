const express = require("express")
const authMiddleware = require("../middleware/verify_token")
const isFieldEmpty = require("../utils/helpers")
const taskRepo = require("../repository/task")

const taskRouter = express.Router()

taskRouter.use(authMiddleware)

taskRouter.post("/create", async (req, res)=>{
    const {title, description} = req.body
    if(isFieldEmpty(title) || isFieldEmpty(description)) {
        return res.status(400).json({
            message: "title or task cannot be empty"
        })
    }
    try {
        const taskItem = await taskRepo.createTask(title, description, req.user.id)
        return res.status(201).json(taskItem)
    } catch(error) {
        return res.status(500).json({
            message: "task cannot be created"
        })
    }
})

taskRouter.get("", async (req, res) => {
    const id = req.user.id
    try {
        const tasks = await taskRepo.getAllTasks(id)
        return res.status(200).json(tasks)
    } catch(error) {
        return res.status(500).json({
            message: "cannot get tasks"
        })
    }
})

taskRouter.get("/status/:id", async (req,res)=> {
    const id = req.params.id
    try {
        await taskRepo.changeStatus(id)
        return res.status(200).json({
            message: "status updated"
        })
    } catch(error) {
        return res.status(500).json({
            message: "cannot update status"
        })
    }
})

taskRouter.delete("/:id", async (req, res) => {
    const id = req.params.id
    try {
        await taskRepo.deleteTask(id)
        return res.status(204).json({
            message: "source deleted"
        })
    } catch(error) {
        return res.status(500).json({
            message: "cannot delete task"
        })
    }
})

module.exports = taskRouter