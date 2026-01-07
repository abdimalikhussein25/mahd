/**
 * Post Routes
 * Handles blog post-related endpoints
 */

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const postController = require('../controllers/postController');
const { authenticate, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

/**
 * @route   GET /api/posts
 * @desc    Get all blog posts
 * @access  Public
 */
router.get('/', postController.getPosts);

/**
 * @route   GET /api/posts/id/:id
 * @desc    Get single blog post by ID (for admin)
 * @access  Private (Admin only)
 */
router.get('/id/:id', authenticate, isAdmin, postController.getPostById);

/**
 * @route   GET /api/posts/related/:id
 * @desc    Get related posts
 * @access  Public
 */
router.get('/related/:id', postController.getRelatedPosts);

/**
 * @route   GET /api/posts/popular
 * @desc    Get popular posts
 * @access  Public
 */
router.get('/popular', postController.getPopularPosts);

/**
 * @route   GET /api/posts/:slug
 * @desc    Get single blog post by slug
 * @access  Public
 */
router.get('/:slug', postController.getPostBySlug);

/**
 * @route   POST /api/posts
 * @desc    Create a new blog post
 * @access  Private (Admin only)
 */
router.post(
  '/',
  authenticate,
  isAdmin,
  upload.single('image'),
  [
    body('title')
      .trim()
      .isLength({ min: 5, max: 255 })
      .withMessage('Title must be between 5 and 255 characters'),
    body('content')
      .trim()
      .notEmpty()
      .withMessage('Content is required'),
    body('categoryId')
      .notEmpty()
      .withMessage('Category is required')
      .custom((value) => {
        const num = parseInt(value, 10);
        if (isNaN(num) || num < 1) {
          throw new Error('Valid category ID is required');
        }
        return true;
      })
  ],
  postController.createPost
);

/**
 * @route   PUT /api/posts/:id
 * @desc    Update a blog post
 * @access  Private (Admin only)
 */
router.put(
  '/:id',
  authenticate,
  isAdmin,
  upload.single('image'),
  [
    body('title')
      .optional()
      .trim()
      .isLength({ min: 5, max: 255 })
      .withMessage('Title must be between 5 and 255 characters'),
    body('content')
      .optional()
      .trim()
      .notEmpty()
      .withMessage('Content cannot be empty'),
    body('categoryId')
      .optional()
      .custom((value) => {
        if (value) {
          const num = parseInt(value, 10);
          if (isNaN(num) || num < 1) {
            throw new Error('Valid category ID is required');
          }
        }
        return true;
      })
  ],
  postController.updatePost
);

/**
 * @route   DELETE /api/posts/:id
 * @desc    Delete a blog post
 * @access  Private (Admin only)
 */
router.delete('/:id', authenticate, isAdmin, postController.deletePost);

module.exports = router;