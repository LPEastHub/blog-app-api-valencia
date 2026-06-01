const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required']
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },
    // Establishes a relationship linking the post directly to a User ID
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Author reference is required']
    },
    creationDate: {
        type: Date,
        default: Date.now // Automatically captures the exact submission timestamp
    }
});

module.exports = mongoose.model('Post', postSchema);