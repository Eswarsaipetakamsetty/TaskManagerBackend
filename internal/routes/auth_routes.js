const isFieldEmpty = require("../utils/helpers")
const express = require("express")
const userRepo = require("../repository/user")
const { createToken } = require("../utils/jwt")
const { verifyPassword } = require("../utils/hash_password")
const authMiddleware = require("../middleware/verify_token")

const appRouter = express.Router()

appRouter.post("/register", async (req, res)=>{
    const {name, email, password} = req.body
    if(isFieldEmpty(name) || isFieldEmpty(email) || isFieldEmpty(password)) {
        return res.status(400).json({message: "Invalid data"})
    }
    try {
        const user = await userRepo.createNewUser(name, email, password)
        const token = createToken(user)
        return res.status(201).json({
            user: user,
            token: token
        })
    } catch(error) {
        console.error(error)
        return res.status(500).json({message: "error occured"})
    }
})

appRouter.post("/login", async (req, res) => {
    const {email, password} = req.body
    console.log(email, password)
    if(isFieldEmpty(email) || isFieldEmpty(password)) {
        return res.status(400).json({message: "Invalid data"})
    }
    try {
        const user = await userRepo.getUser(email)
        const checkPassword = await verifyPassword(password, user.password)
        if(! checkPassword) {
            return res.status(401).json({
                message: "email or password is incorrect"
            })
        }
        const respUser = {
            id: user.id,
            name: user.name,
            email: user.email
        }
        const token = await createToken(respUser)
        return res.status(200).json({
            user: respUser,
            token: token
        })
    } catch(error) {
        console.error(error)
        return res.status(500).json({message: "error occured"})
    }
})

appRouter.get("/verify_token", authMiddleware, async (req, res) => {
    const respUser = {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email
    }
    return res.status(200).json(respUser)
})

module.exports = {appRouter}