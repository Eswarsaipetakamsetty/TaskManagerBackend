const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()

const SECRET_KEY = process.env.JWT_SECRET

const createToken = (user) => {
    const payload = user

    const token = jwt.sign(payload, SECRET_KEY, {
        expiresIn: "7d"
    })

    return token
}

const verifyToken = (token) => {
    return new Promise((res, rej)=> {
        jwt.verify(token, SECRET_KEY, (err, result)=>{
            if(err){
                console.log(err)
                rej(err)
            } else {
                res(result)
            }
        })
    })
}


module.exports = {createToken, verifyToken}