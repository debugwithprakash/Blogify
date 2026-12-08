const express = require('express')
const router = express.Router()
const {upload} = require('../controllers/user.controller')
const {
    handleUserSignup,
    handleUserLogin,
    handleUserLogout
} = require('../controllers/user.controller')

router.get('/signup', (req, res) => {
    return res.render('signup')
})

router.get('/login', (req, res) => {
    return res.render('login')
})

router.get('/profile', (req, res) => {
    return res.render('profilePage')
})

router.post('/logout', handleUserLogout)

router.post('/signup',upload.single('profileImg'), handleUserSignup)

router.post('/login', handleUserLogin)

module.exports = router