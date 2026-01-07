/**
 * Home Page
 * Modern blog home page with engaging design
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI, categoriesAPI } from '../services/api';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchPosts();
    fetchCategories();
    fetchFeaturedPosts();
  }, [pagination.page, searchQuery]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await postsAPI.getAll({
        page: pagination.page,
        limit: 9,
        search: searchQuery || undefined
      });
      setPosts(response.data.data.posts);
      setPagination(response.data.data.pagination);
      setError(null);
    } catch (err) {
      setError('Failed to load posts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchFeaturedPosts = async () => {
    try {
      const response = await postsAPI.getAll({ limit: 3 });
      setFeaturedPosts(response.data.data.posts.slice(0, 3));
    } catch (err) {
      console.error('Failed to load featured posts', err);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data.data.categories.slice(0, 8));
    } catch (err) {
      console.error('Failed to load categories', err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination({ ...pagination, page: 1 });
    fetchPosts();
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
    return defaultImage;
  };

  const heroImages = ['/23.jpg', '/2.jpg', '/unnamed.jpg'];
  const featuredPost = featuredPosts[0];
  const latestPosts = posts.slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20 md:py-28 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url(${heroImages[0]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}></div>
        </div>

        <div className="relative container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-lime-400/20 backdrop-blur-sm border border-lime-400/30 text-lime-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Welcome to HAruun Academy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
              Academic Excellence at Your Fingertips
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Discover valuable resources, scholarship opportunities, and expert insights to fuel your learning journey
            </p>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
                <div className="flex-1 flex items-center">
                  <svg className="w-5 h-5 text-blue-200 ml-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles, scholarships, resources..."
                    className="flex-1 bg-transparent border-none outline-none text-white placeholder-blue-200 py-3"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-lime-400 text-gray-900 px-8 py-3 rounded-xl font-bold hover:bg-lime-300 transition whitespace-nowrap"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white -mt-12 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{pagination.total || '0'}</div>
              <div className="text-gray-600 font-medium">Total Articles</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-lime-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{categories.length}</div>
              <div className="text-gray-600 font-medium">Categories</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">100+</div>
              <div className="text-gray-600 font-medium">Scholarships</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-lime-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">5K+</div>
              <div className="text-gray-600 font-medium">Readers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post Section */}
      {featuredPost && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="flex items-center gap-2 mb-8">
              <div className="h-1 w-12 bg-lime-400 rounded-full"></div>
              <span className="text-sm font-semibold text-lime-600 uppercase tracking-wide">Featured Article</span>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div>
                  <span className="inline-block bg-lime-400 text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                    {featuredPost.category?.name || 'Featured'}
                  </span>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-xl text-gray-600 leading-relaxed mb-6">
                    {featuredPost.excerpt || featuredPost.content.substring(0, 200) + '...'}
                  </p>
                </div>
                <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
                  <div className="w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold">
                    {featuredPost.author?.username?.charAt(0).toUpperCase() || 'A'}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{featuredPost.author?.username || 'Author'}</div>
                    <div className="text-sm text-gray-500">{formatDate(featuredPost.createdAt)}</div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 ml-auto">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>10 min read</span>
                  </div>
                </div>
                <Link
                  to={`/post/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 bg-blue-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition shadow-lg hover:shadow-xl"
                >
                  Read Full Article
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={getImageUrl(featuredPost.image, heroImages[0])}
                    alt={featuredPost.title}
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-lime-400 rounded-2xl shadow-xl flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Categories Grid Section */}
      {categories.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-1 w-12 bg-lime-400 rounded-full"></div>
                  <span className="text-sm font-semibold text-lime-600 uppercase tracking-wide">Browse Topics</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Explore by Category</h2>
              </div>
              <Link
                to="/categories"
                className="hidden md:flex items-center gap-2 text-blue-900 font-semibold hover:text-blue-800 transition"
              >
                View All
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/categories?category=${category.slug}`}
                  className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:from-blue-50 hover:to-lime-50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl border-2 border-transparent hover:border-lime-400"
                >
                  <div className="w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-lime-400 transition">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500">{category.postCount || 0} articles</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-1 w-12 bg-lime-400 rounded-full"></div>
                <span className="text-sm font-semibold text-lime-600 uppercase tracking-wide">Latest Updates</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Recent Articles</h2>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-6 py-4 rounded-lg mb-8">
              <p className="font-semibold">Error</p>
              <p>{error}</p>
            </div>
          )}

          {loading && posts.length === 0 ? (
            <div className="flex justify-center items-center min-h-96">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-900 border-t-transparent mb-6"></div>
                <p className="text-2xl text-gray-600 font-medium">Loading articles...</p>
              </div>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-24 bg-white rounded-3xl">
              <svg className="mx-auto h-28 w-28 text-gray-400 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-3xl font-semibold text-gray-700 mb-3">No articles found</p>
              <p className="text-lg text-gray-500">Try adjusting your search or check back later.</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {latestPosts.map((post, index) => {
                  const images = ['/23.jpg', '/2.jpg', '/unnamed.jpg'];
                  const postImage = getImageUrl(post.image, images[index % images.length]);
                  
                  return (
                    <Link
                      key={post.id}
                      to={`/post/${post.slug}`}
                      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={postImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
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
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-900 transition line-clamp-2 leading-tight">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="text-gray-600 mb-5 line-clamp-2 leading-relaxed">
                            {post.excerpt}
                          </p>
                        )}
                        <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {post.author?.username?.charAt(0).toUpperCase() || 'A'}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 text-sm">{post.author?.username}</div>
                              <div className="text-xs text-gray-500">{formatDate(post.createdAt)}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* View More Button */}
              <div className="text-center mb-12">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 bg-blue-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition shadow-lg hover:shadow-xl"
                >
                  View All Articles
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="flex justify-center items-center gap-4">
                  <button
                    onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                    disabled={pagination.page === 1}
                    className="px-6 py-3 border-2 border-gray-300 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 hover:border-blue-900 transition font-semibold"
                  >
                    Previous
                  </button>
                  <div className="px-6 py-3 bg-blue-900 text-white rounded-xl font-bold shadow-lg">
                    Page {pagination.page} of {pagination.totalPages}
                  </div>
                  <button
                    onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                    disabled={pagination.page >= pagination.totalPages}
                    className="px-6 py-3 border-2 border-gray-300 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 hover:border-blue-900 transition font-semibold"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter/CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-lime-400/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-lime-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Stay Updated</h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Get the latest articles, scholarship updates, and educational resources delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-400"
              />
              <button className="bg-lime-400 text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-lime-300 transition shadow-xl">
                Subscribe
              </button>
            </div>
            <p className="text-sm text-blue-200 mt-4">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;