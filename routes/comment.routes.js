const express = require('express')
const router = express.Router()
const {
    handleBlogComment
} = require('../controllers/comment.controller')

router.post('/blog/:id/comment', handleBlogComment)

module.exports = router