const connectDB = require("../config/db")
const { hashPassword } = require("../utils/hash_password")

class User {
    constructor() {
        this.db = connectDB()
    }

    async createNewUser(name, email, password) {
        const hashedPassword = await hashPassword(password)
        try {
            const result = await this.db.query(`INSERT INTO users (name, email, password)
                VALUES ($1, $2, $3)
                RETURNING id`, [name, email, hashedPassword])
            return {id: result.rows[0].id, name, email}
        } catch(err) {
            console.log(err)
            throw err
        }
    }

    async getUser(email) {
        try {
            const result = await this.db.query(`SELECT id, name, email, password FROM users
                WHERE email = $1`, [email])
            if(result.rows.length == 0){
                throw new Error("email id or password doesn't exists")
            }
            return {id: result.rows[0].id, name: result.rows[0].name,
                email: email,
                password: result.rows[0].password
            }
        }
        catch(err) {
            console.log(err)
            throw err
        }
    }
}

module.exports = new User()