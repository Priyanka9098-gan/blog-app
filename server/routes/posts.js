const express = require('express');
const Post = require('../models/Post');
const auth = require('../middleware/auth');
const router = express.Router();

// Create
router.post('/', auth, async (req, res) => {
  const { title, imageURL, content } = req.body;
  try {
    const post = new Post({ title, imageURL, content, username: req.user.username });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: 'Post creation failed', details: err.message });
  }
});

// Read All
router.get('/', async (req, res) => {
  const { search = '', page = 1, limit = 5 } = req.query;
  const query = {
    $or: [
      { title: { $regex: search, $options: 'i' } },
      { username: { $regex: search, $options: 'i' } }
    ]
  };
  const posts = await Post.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));
  res.json(posts);
});

// Read One
router.get('/:id', async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

// Update
router.put('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post || post.username !== req.user.username)
    return res.status(403).json({ message: 'Unauthorized' });

  Object.assign(post, req.body);
  await post.save();
  res.json(post);
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post || post.username !== req.user.username)
    return res.status(403).json({ message: 'Unauthorized' });

  await post.deleteOne();
  res.json({ message: 'Post deleted' });
});

module.exports = router;