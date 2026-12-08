const { validateToken } = require('../services/authentication.services')

async function checkForAuthentication(req, res, next) {
    const token = req.cookies?.token

    if (!token) {
        req.user = null;
        return next();
    }

    try {
        const user = await validateToken(token)
        req.user = user
    } catch (error) {
        req.user = null
    }

    return next()
}

async function restrictToLoggedInUserOnly(req, res, next) {
    if (!req.user) {
        return res.redirect('/user/login')
    }

    return next()
}

module.exports = {
    checkForAuthentication,
    restrictToLoggedInUserOnly
}