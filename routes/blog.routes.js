const { render } = require('ejs')
const express = require('express')
const router = express.Router()
const {upload} = require('../controllers/user.controller')
const blog = require('../models/blog.model')
const comments = require('../models/comment.model')
const {
    handlePublishBlog
} = require('../controllers/blog.controller')

router.get('/',async (req, res) => {
    const allBlogs = await blog.find({}).populate('createdBy')
    return res.render('homePage', {
        blogs: allBlogs
    })
})

router.get('/about', (req, res) => {
    return res.render('aboutPage')
})

router.get('/contact', (req, res) => {
    return res.render('contactPage')
})

router.get('/add-new-blog', (req, res) => {
    return res.render('addBlogPage')
})

router.get('/blog/:id',async (req, res) => {
    const targetBlog = await blog.findById(req.params.id).populate('createdBy')
    const allComments = await comments.find({commentFor: req.params.id}).populate('createdBy')
    return res.render('blogPage', {
        blog: targetBlog,
        comments: allComments
    })
})

router.post('/add-new-blog', upload.single('coverImg'), handlePublishBlog)
module.exports = router