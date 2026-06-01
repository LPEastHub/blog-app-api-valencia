const Post = require('../models/Post');
const auth = require('../auth');

// Get All Posts
module.exports.getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'username email');
        res.status(200).send(posts);
    } catch (error) {
        auth.errorHandler(error, req, res);
    }
};

// Get Single Post
module.exports.getPostById = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('author', 'username email');
        if (!post) {
            return res.status(404).send({ message: 'Post not found' });
        }
        res.status(200).send(post);
    } catch (error) {
        auth.errorHandler(error, req, res);
    }
};

// Create Post
module.exports.createPost = async (req, res) => {
    try {
        const { title, content } = req.body;

        const newPost = new Post({
            title,
            content,
            author: req.user.id 
        });

        await newPost.save();
        res.status(201).send({ message: 'Post created successfully!', post: newPost });
    } catch (error) {
        auth.errorHandler(error, req, res);
    }
};

// Update Post
module.exports.updatePost = async (req, res) => {
    try {
        const { title, content } = req.body;
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).send({ message: 'Post not found' });
        }

        if (post.author.toString() !== req.user.id) {
            return res.status(403).send({ message: 'Action Forbidden. You do not own this post.' });
        }

        post.title = title || post.title;
        post.content = content || post.content;

        await post.save();
        res.status(200).send({ message: 'Post updated successfully!', post });
    } catch (error) {
        auth.errorHandler(error, req, res);
    }
};

// Delete Post
module.exports.deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).send({ message: 'Post not found' });
        }

        if (post.author.toString() === req.user.id || req.user.isAdmin) {
            await Post.findByIdAndDelete(req.params.id);
            return res.status(200).send({ message: 'Post deleted successfully!' });
        } else {
            return res.status(403).send({ message: 'Action Forbidden. Only the author or an admin can delete this post.' });
        }
    } catch (error) {
        auth.errorHandler(error, req, res);
    }
};