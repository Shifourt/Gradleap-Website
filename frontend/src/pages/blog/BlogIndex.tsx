import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Search } from 'lucide-react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { BlogPost } from '../../utils/types';
import { format } from 'date-fns';

export default function BlogIndex() {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const [featuredBlogs, setFeaturedBlogs] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const getBaseApiUrl = () => {
        let baseUrl = import.meta.env.VITE_SERVICES_API_URL || "http://localhost:8000/api";
        if (baseUrl.endsWith('/')) baseUrl = baseUrl.slice(0, -1);
        if (!baseUrl.endsWith('/api')) baseUrl = `${baseUrl}/api`;
        return baseUrl;
    };

    const getAbsoluteImageUrl = (url: string) => {
        if (!url) return '';
        if (url.startsWith('http')) return url;
        const host = import.meta.env.VITE_SERVICES_API_URL
            ? import.meta.env.VITE_SERVICES_API_URL.replace(/\/api\/?$/, '')
            : 'http://localhost:8000';
        return `${host}${url.startsWith('/') ? '' : '/'}${url}`;
    };

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const baseUrl = getBaseApiUrl();
                const [postsRes, featuredRes] = await Promise.all([
                    axios.get(`${baseUrl}/blogs/`),
                    axios.get(`${baseUrl}/blogs/featured/`)
                ]);

                setBlogs(postsRes.data);
                // Fallback to regular blogs if no featured blogs exist
                setFeaturedBlogs(featuredRes.data.length > 0 ? featuredRes.data : postsRes.data.slice(0, 3));
            } catch (err: any) {
                console.error('Failed to fetch blogs:', err);
                setError('Failed to load blog posts. Please try again later.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const getCategoryName = (category: any) => {
        return typeof category === 'object' ? category.name : category;
    };

    const filteredBlogs = blogs.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        getCategoryName(post.category).toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 font-sans">
            {/* Hero Section */}
            <div className="flex flex-col items-center justify-center text-center px-4 py-16 sm:py-24">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="px-4 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-full mb-6"
                >
                    Blog
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-5xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4"
                >
                    Discover our latest news
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-base text-slate-500 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed"
                >
                    Discover the achievements that set us apart. From groundbreaking projects to industry accolades, we take pride in our accomplishments.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full p-1.5 pl-5 shadow-sm focus-within:ring-2 focus-within:ring-primary/20 transition-all"
                >
                    <Search size={18} className="text-slate-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search articles..."
                        className="flex-1 bg-transparent border-none outline-none text-sm px-3 text-slate-700 dark:text-slate-300 placeholder:text-slate-400"
                    />
                    <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">
                        Find Now
                    </button>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-24 space-y-4">
                        <Loader2 className="w-10 h-10 text-primary animate-spin" />
                        <p className="text-slate-500 font-medium">Loading insights...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-6 rounded-2xl text-center font-medium max-w-2xl mx-auto">
                        {error}
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">

                        {/* Main Content Area: Left Side */}
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
                                Latest Articles
                            </h2>

                            {filteredBlogs.length === 0 ? (
                                <div className="text-center py-24 text-slate-500 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
                                    No posts found matching your search.
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-8">
                                    {filteredBlogs.map((post, index) => (
                                        <motion.article
                                            key={post.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <Link to={`/blog/${post.slug}`} className="group relative block rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-square md:aspect-[4/5] bg-slate-100 dark:bg-slate-800 shadow-sm hover:shadow-xl transition-all duration-300">
                                                {/* Background Image */}
                                                <img
                                                    src={getAbsoluteImageUrl(post.cover_image)}
                                                    alt={post.title}
                                                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                                />
                                                {/* Gradient Overlay */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-black/10"></div>

                                                {/* Content Wrapper */}
                                                <div className="absolute inset-0 flex flex-col justify-end p-6">
                                                    {/* Category Pill */}
                                                    <div className="mb-3">
                                                        <span className="px-3 py-1 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-[10px] font-bold uppercase tracking-wider rounded-md shadow-sm">
                                                            {getCategoryName(post.category)}
                                                        </span>
                                                    </div>
                                                    {/* Title */}
                                                    <h3 className="text-white font-bold text-xl sm:text-2xl leading-tight mb-3 line-clamp-3">
                                                        {post.title}
                                                    </h3>
                                                    {/* Excerpt */}
                                                    <p className="text-slate-200 text-sm line-clamp-2 md:line-clamp-3 leading-relaxed">
                                                        {post.excerpt}
                                                    </p>
                                                </div>
                                            </Link>
                                        </motion.article>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Sidebar: Right Side */}
                        <div className="w-full lg:w-[320px] shrink-0">

                            {/* Featured List */}
                            <div className="mb-12">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-3">
                                    Featured
                                </h3>
                                <div className="flex flex-col gap-6">
                                    {featuredBlogs.map((post) => (
                                        <Link key={`feat-${post.id}`} to={`/blog/${post.slug}`} className="group flex gap-4 items-center">
                                            {/* Thumbnail */}
                                            <div className="w-20 h-20 rounded-[14px] overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                                                <img
                                                    src={getAbsoluteImageUrl(post.cover_image)}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            </div>
                                            {/* Info */}
                                            <div className="flex flex-col">
                                                <span className="text-slate-400 text-xs font-medium mb-1.5 flex items-center">
                                                    {format(new Date(post.created_at), 'MMMM d, yyyy')}
                                                </span>
                                                <h4 className="text-slate-900 dark:text-white text-sm font-bold line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                                                    {post.title}
                                                </h4>
                                            </div>
                                        </Link>
                                    ))}
                                    {featuredBlogs.length === 0 && (
                                        <p className="text-sm text-slate-500">No featured posts.</p>
                                    )}
                                </div>
                            </div>

                            {/* Latest List (reusing blogs) */}
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800 pb-3">
                                    Latest
                                </h3>
                                <div className="flex flex-col gap-6">
                                    {blogs.slice(0, 4).map((post) => (
                                        <Link key={`latest-${post.id}`} to={`/blog/${post.slug}`} className="group flex gap-4 items-center">
                                            {/* Thumbnail */}
                                            <div className="w-20 h-20 rounded-[14px] overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                                                <img
                                                    src={getAbsoluteImageUrl(post.cover_image)}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            </div>
                                            {/* Info */}
                                            <div className="flex flex-col">
                                                <span className="text-slate-400 text-xs font-medium mb-1.5 flex items-center">
                                                    {format(new Date(post.created_at), 'MMMM d, yyyy')}
                                                </span>
                                                <h4 className="text-slate-900 dark:text-white text-sm font-bold line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                                                    {post.title}
                                                </h4>
                                            </div>
                                        </Link>
                                    ))}
                                    {blogs.length === 0 && (
                                        <p className="text-sm text-slate-500">No latest posts.</p>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
