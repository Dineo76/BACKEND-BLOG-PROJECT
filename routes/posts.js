const router = require('express').Router();
const auth = require("middleware/authMiddleware.js");
const { getWall, createPost } = require('../controllers/postController');

router.get('/', getWall);
router.post('/', auth, createPost);

module.exports = router;
