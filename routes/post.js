const express = require('express');
const router = express.Router();
const postController = require('../controllers/post');
const auth = require('../auth');

router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);
router.post('/', auth.verify, postController.createPost);
router.put('/:id', auth.verify, postController.updatePost);
router.delete('/:id', auth.verify, postController.deletePost);

module.exports = router;