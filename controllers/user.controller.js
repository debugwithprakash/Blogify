const user = require('../models/user.model')
const bcrypt = require('bcrypt')
const multer = require('multer')
const PATH = require('path')
const {
    generateNewToken,
    validateToken
} = require('../services/authentication.services')

const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, PATH.resolve('./public/uploads'));
    },

    filename: function (req, file, cb) {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName);
    }

});

const upload = multer({ storage });


async function handleUserSignup(req, res) {
    const body = req.body
    const newUser = await user.create({
        fullName: body.fullName,
        email: body.email,
        password: body.password,
        profileImg: req.file
            ? `/uploads/${req.file.filename}`
            : '/profileImg.webp',
        role: body.role
    })
    const token = await generateNewToken(newUser)
    res.cookie('token', token)
    return res.redirect('/')
}

async function handleUserLogin(req, res) {
    try {
        const email = req.body.email.trim().toLowerCase();
        const password = req.body.password;

        const targetUser = await user.findOne({ email })
        if (!targetUser) return res.status(401).render('login', {
            error: 'Invalid email or password'
        })

        const isPasswordMatch = await bcrypt.compare(password, targetUser.password)
        if (!isPasswordMatch) return res.status(401).render('login', {
            error: 'Invalid email or password'
        })

        const token = await generateNewToken(targetUser)
        res.cookie('token', token)

        return res.redirect('/')
    } catch (error) {
        return res.status(500).render('login', {
            error: 'Something went wrong. Please try again '
        })
    }
}

function handleUserLogout(req, res) {
    return res.clearCookie('token').redirect('/')
}

module.exports = {
    handleUserSignup,
    handleUserLogin,
    upload,
    handleUserLogout
}