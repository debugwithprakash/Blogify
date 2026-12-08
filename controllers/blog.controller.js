const blog = require('../models/blog.model')

async function handlePublishBlog(req, res) {
    const { title, category, content } = req.body;

    const newBlog = await blog.create({
        title,
        category,
        content,
        coverImg: req.file
            ?`/uploads/${req.file.filename}`
            :'/defaultBlogImg.webp',
        createdBy: req.user.id
    })

    return res.redirect('/')
}

module.exports = {
    handlePublishBlog
}