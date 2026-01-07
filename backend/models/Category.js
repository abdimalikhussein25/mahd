/**
 * Category Model
 * Defines the Category table structure
 */

const { DataTypes } = require('sequelize');
const slugify = require('slugify');
const { sequelize } = require('../config/database');

const Category = sequelize.define('Category', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true,
      len: [2, 100]
    }
  },
  slug: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'categories',
  timestamps: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
});

// Generate slug before creating/updating
Category.beforeValidate((category) => {
  if (category.name && !category.slug) {
    category.slug = slugify(category.name, { lower: true, strict: true });
  }
});

Category.beforeUpdate((category) => {
  if (category.changed('name') && category.name) {
    category.slug = slugify(category.name, { lower: true, strict: true });
  }
});

module.exports = Category;