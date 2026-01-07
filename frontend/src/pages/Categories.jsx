/**
 * Categories Page
 * Modern design with category filtering and posts display
 */

import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { postsAPI, categoriesAPI } from '../services/api';

const Categories = () => {
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category');
  
  const [categories, setCategories] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      fetchPosts();
    } else {
      setPosts([]);
      setLoading(false);
    }
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data.data.categories);
    } catch (err) {
      console.error('Failed to load categories', err);
    }
  };

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await postsAPI.getAll({
        category: selectedCategory,
        limit: 12
      });
      setPosts(response.data.data.posts);
    } catch (err) {
      console.error('Failed to load posts', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getImageUrl = (image, defaultImage = '/unnamed.jpg') => {
    if (image && !image.startsWith('http')) {
      return `http://localhost:5001${image}`;
    }
    if (image && image.startsWith('http')) return image;
    const images = ['/23.jpg', '/2.jpg', '/unnamed.jpg'];
    return images[Math.floor(Math.random() * images.length)];
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative text-center py-24 md:py-32 mb-16 rounded-3xl overflow-hidden mx-4 md:mx-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/23.jpg)' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/85 to-blue-900/90"></div>
        <div className="relative z-10 text-white px-4">
          <div className="inline-block bg-lime-400/20 backdrop-blur-sm border border-lime-400/30 text-lime-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Explore Our Content
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">Browse Categories</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Explore our content by category - from academic articles to scholarship opportunities
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <div className="container mx-auto px-4 mb-12">
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/categories"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg ${
              !selectedCategory
                ? 'bg-gradient-to-r from-blue-900 to-blue-800 text-white scale-105 shadow-xl'
                : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 hover:border-blue-900'
            }`}
          >
            {!selectedCategory && (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            All Categories
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/categories?category=${category.slug}`}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg ${
                selectedCategory === category.slug
                  ? 'bg-gradient-to-r from-blue-900 to-blue-800 text-white scale-105 shadow-xl'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 hover:border-blue-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              {category.name}
              <span className="text-sm opacity-75">({category.postCount || 0})</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      {selectedCategory && (
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-900 border-t-transparent mb-6"></div>
              <p className="text-xl text-gray-600 font-medium">Loading posts...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-lg border border-gray-200">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-2xl font-semibold text-gray-900 mb-2">No posts found</p>
              <p className="text-gray-600 mb-8">This category doesn't have any posts yet.</p>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition font-semibold shadow-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Browse All Categories
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <Link
                  key={post.id}
                  to={`/post/${post.slug}`}
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={getImageUrl(post.image, ['/23.jpg', '/2.jpg', '/unnamed.jpg'][index % 3])}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-lime-400 text-gray-900 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                        {post.category?.name}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      <div className="flex items-center gap-1 text-gray-600 text-xs font-medium">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>5 min</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-blue-900 transition text-gray-900">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl flex items-center justify-center text-white font-semibold text-sm shadow-md">
                          {post.author?.username?.charAt(0).toUpperCase() || 'A'}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{post.author?.username}</div>
                          <div className="text-xs text-gray-500">{formatDate(post.createdAt)}</div>
                        </div>
                      </div>
                      <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-900 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Empty State when no category selected */}
      {!selectedCategory && (
        <div className="container mx-auto px-4">
          <div className="text-center py-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <svg className="w-12 h-12 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Select a Category</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose a category above to browse articles and content in that topic area.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
