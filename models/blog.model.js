const mongoose = require('mongoose')
const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        enum: [
            'Technology',
            'Programming',
            'Web Development',
            'AI & Machine Learning',
            'Data Science',
            'Career',
            'Education',
            'Other'
        ]
    },
    coverImg: {
        type: String,
        default: '/defaultBlogImg.png'
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
    }
}, { timestamps: true })

const blog = mongoose.model('blog', blogSchema)

module.exports = blog