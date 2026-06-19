// RESTful API endpoints
const express = require('express');
const router = express.Router();

router.get('/api/users', (req, res) => res.json({users: []}));
router.post('/api/users', (req, res) => res.json({created: true}));
router.get('/api/posts', (req, res) => res.json({posts: []}));

module.exports = router;
