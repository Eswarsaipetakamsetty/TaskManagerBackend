const bcrypt = require('bcrypt')

const hashPassword = async (password) => {
    const saltRounds = 5
    const hashedPassword = await bcrypt.hash(password, saltRounds)
    return hashedPassword
}

const verifyPassword = async (password, hashedPassword) => {
    const isMatch = await bcrypt.compare(password, hashedPassword)
    return isMatch
}

module.exports = {hashPassword, verifyPassword}