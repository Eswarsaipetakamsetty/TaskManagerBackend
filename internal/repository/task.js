const connectDB = require("../config/db");

class Task {
    constructor() {
        this.db = connectDB()
    }

    async createTask(title, description, userId) {
        try {
            const result = await this.db.query(`INSERT INTO tasks (title, description, user_id)
                VALUES ($1, $2, $3) RETURNING id, created_at, status`, [title, description, userId])
            const id = result.rows[0].id
            const created_at = result.rows[0].created_at
            const status = result.rows[0].status
            return {id, title, description, created_at, status}
        } catch(error) {
            console.log(error)
            throw error
        }
    }

    async getTaskByID(id) {
        try {
            const result = await this.db.query(`SELECT title, description FROM tasks
                WHERE id = $1`, [id])
            if(result.rowCount == 0){
                throw new Error(`No task with ${id} found`)
            }
            const title = result.rows[0].title
            const task = result.rows[0].task
            return {id, title, task}
        } catch(error) {
            console.log(error)
            throw error
        }
    }

    async getAllTasks(userId) {
        try {
            const result = await this.db.query(`SELECT id, title, description, created_at, status FROM tasks
                WHERE user_id = $1 ORDER BY created_at DESC`, [userId])
            if(result.rowCount == 0){
                throw new Error(`No tasks found`)
            }
            const data = result.rows
            return data
        } catch(error) {
            console.log(error)
            throw error
        }
    }

    async changeStatus(taskId) {
        try {
            await this.db.query(`UPDATE tasks SET status = 'completed' WHERE id = $1`, [taskId])
        } catch(error) {
            console.log(error)
            throw error
        }
    }

    async deleteTask(taskId) {
        try {
            await this.db.query(`DELETE FROM tasks WHERE id = $1`, [taskId])
        } catch(error) {
            console.log(error)
            throw error
        }
    }
}

module.exports = new Task()