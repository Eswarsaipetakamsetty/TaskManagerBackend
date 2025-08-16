const pg = require('pg')
const dotenv = require('dotenv')

dotenv.config()

const {Pool} = pg

const connectDB = () => {
    const pool = new Pool({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD
    })

    pool.on('connect', ()=>{
        console.log('Connected to database')
    })

    return pool
}

module.exports = connectDB