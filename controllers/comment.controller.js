const comment = require('../models/comment.model')

async function handleBlogComment(req, res) {
    const blogId = req.params.id
    
    const newComment = await comment.create({
        commentBody: req.body.commentBody,
        commentFor: blogId,
        createdBy: req.user.id
    })
    console.log(newComment)

    return res.redirect(`/blog/${blogId}`)
}

module.exports = {
    handleBlogComment
}