/**
 * Category Controller
 * Handles category-related operations
 */

const { validationResult } = require('express-validator');
const Category = require('../models/Category');
const Post = require('../models/Post');

/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Public
 */
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      order: [['name', 'ASC']],
      include: [
        {
          model: Post,
          as: 'posts',
          attributes: ['id'],
          where: { published: true },
          required: false
        }
      ]
    });

    // Add post count to each category
    const categoriesWithCount = await Promise.all(
      categories.map(async (category) => {
        const postCount = await Post.count({
          where: { categoryId: category.id, published: true }
        });
        return {
          ...category.toJSON(),
          postCount
        };
      })
    );

    res.json({
      success: true,
      data: { categories: categoriesWithCount }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/categories
 * @desc    Create a new category
 * @access  Private (Admin only)
 */
const createCategory = async (req, res, next) => {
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

    const { name, description } = req.body;

    // Check if category already exists
    const existingCategory = await Category.findOne({
      where: { name }
    });

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: 'Category already exists'
      });
    }

    // Create category
    const category = await Category.create({
      name,
      description
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: { category }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete a category
 * @access  Private (Admin only)
 */
const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find category
    const category = await Category.findByPk(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    // Check if category has posts
    const postCount = await Post.count({
      where: { categoryId: id }
    });

    if (postCount > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete category with existing posts'
      });
    }

    // Delete category
    await category.destroy();

    res.json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  createCategory,
  deleteCategory
};