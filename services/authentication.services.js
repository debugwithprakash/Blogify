const jwt = require("jsonwebtoken")

async function generateNewToken(user) {
    const payload = {
        fullName: user.fullName,
        id: user._id,
        email: user.email,
        role: user.role,
        profileImg: user.profileImg
    }
    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '1d'
    })
}

async function validateToken(token) {
    if(!token) return null
    try {
        return await jwt.verify(token, process.env.JWT_SECRET)
    } catch(error) {
        return null
    }
}

module.exports = {
    generateNewToken,
    validateToken
}