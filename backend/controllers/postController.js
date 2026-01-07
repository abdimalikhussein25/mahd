/**
 * Post Controller
 * Handles all blog post-related operations
 */

const { validationResult } = require('express-validator');
const Post = require('../models/Post');
const Category = require('../models/Category');
const User = require('../models/User');
const fs = require('fs');
const path = require('path');

/**
 * @route   GET /api/posts
 * @desc    Get all blog posts (with pagination and filtering)
 * @access  Public
 */
const getPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const categorySlug = req.query.category;
    const search = req.query.search;

    // Build where clause
    const where = { published: true };
    
    if (categorySlug) {
      const category = await Category.findOne({ where: { slug: categorySlug } });
      if (category) {
        where.categoryId = category.id;
      }
    }

    if (search) {
      where.title = {
        [require('sequelize').Op.like]: `%${search}%`
      };
    }

    // Determine sort order
    let order = [['createdAt', 'DESC']];
    if (req.query.sort === 'popular') {
      order = [['views', 'DESC'], ['createdAt', 'DESC']];
    } else if (req.query.sort === 'oldest') {
      order = [['createdAt', 'ASC']];
    }

    // Get posts with pagination
    const { count, rows: posts } = await Post.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        }
      ],
      order,
      limit,
      offset
    });

    res.json({
      success: true,
      data: {
        posts,
        pagination: {
          total: count,
          page,
          limit,
          totalPages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/:slug
 * @desc    Get single blog post by slug
 * @access  Public
 */
const getPostBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const post = await Post.findOne({
      where: { slug, published: true },
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        }
      ]
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Increment view count
    await post.increment('views');

    res.json({
      success: true,
      data: { post }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/id/:id
 * @desc    Get single blog post by ID (for admin editing)
 * @access  Private (Admin only)
 */
const getPostById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const post = await Post.findByPk(id, {
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        }
      ]
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.json({
      success: true,
      data: { post }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/posts
 * @desc    Create a new blog post
 * @access  Private (Admin only)
 */
const createPost = async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { title, content, excerpt, categoryId, published, metaDescription, metaKeywords, publishedAt } = req.body;

    // Check if category exists
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Handle image upload
    let imagePath = null;
    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    // Create post
    const post = await Post.create({
      title,
      content,
      excerpt: excerpt || content.substring(0, 200) + '...',
      image: imagePath,
      categoryId,
      authorId: req.user.id,
      published: published !== undefined ? published : true,
      metaDescription: metaDescription || null,
      metaKeywords: metaKeywords || null,
      publishedAt: publishedAt || (published !== false ? new Date() : null)
    });

    // Fetch post with relations
    const createdPost = await Post.findByPk(post.id, {
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: { post: createdPost }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/posts/:id
 * @desc    Update a blog post
 * @access  Private (Admin only)
 */
const updatePost = async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const { title, content, excerpt, published } = req.body;
    const categoryId = req.body.categoryId ? parseInt(req.body.categoryId, 10) : undefined;

    // Find post
    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if category exists (if provided)
    if (categoryId) {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found'
        });
      }
    }

    // Handle image upload (if new image is provided)
    if (req.file) {
      // Delete old image if exists
      if (post.image) {
        const oldImagePath = path.join(__dirname, '..', post.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      req.body.image = `/uploads/${req.file.filename}`;
    }

    // Update post
    await post.update({
      title: title || post.title,
      content: content || post.content,
      excerpt: excerpt !== undefined ? excerpt : post.excerpt,
      image: req.body.image || post.image,
      categoryId: categoryId || post.categoryId,
      published: published !== undefined ? published : post.published,
      metaDescription: metaDescription !== undefined ? metaDescription : post.metaDescription,
      metaKeywords: metaKeywords !== undefined ? metaKeywords : post.metaKeywords,
      publishedAt: publishedAt !== undefined ? publishedAt : post.publishedAt
    });

    // Fetch updated post with relations
    const updatedPost = await Post.findByPk(post.id, {
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        }
      ]
    });

    res.json({
      success: true,
      message: 'Post updated successfully',
      data: { post: updatedPost }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/posts/:id
 * @desc    Delete a blog post
 * @access  Private (Admin only)
 */
const deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find post
    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Delete associated image if exists
    if (post.image) {
      const imagePath = path.join(__dirname, '..', post.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    // Delete post
    await post.destroy();

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/related/:id
 * @desc    Get related posts (by category)
 * @access  Public
 */
const getRelatedPosts = async (req, res, next) => {
  try {
    const { id } = req.params;
    const limit = parseInt(req.query.limit) || 4;

    // Get the current post
    const currentPost = await Post.findByPk(id);
    if (!currentPost) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Get related posts from same category, excluding current post
    const relatedPosts = await Post.findAll({
      where: {
        categoryId: currentPost.categoryId,
        id: { [require('sequelize').Op.ne]: id },
        published: true
      },
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        }
      ],
      order: [['createdAt', 'DESC']],
      limit
    });

    res.json({
      success: true,
      data: { posts: relatedPosts }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/popular
 * @desc    Get popular posts (by views)
 * @access  Public
 */
const getPopularPosts = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 5;

    const popularPosts = await Post.findAll({
      where: { published: true },
      include: [
        {
          model: User,
          as: 'author',
          attributes: ['id', 'username', 'email']
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        }
      ],
      order: [['views', 'DESC'], ['createdAt', 'DESC']],
      limit
    });

    res.json({
      success: true,
      data: { posts: popularPosts }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  getPostBySlug,
  getPostById,
  getRelatedPosts,
  getPopularPosts,
  createPost,
  updatePost,
  deletePost
};