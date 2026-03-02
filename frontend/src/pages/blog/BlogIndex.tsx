import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { BlogPost } from '../../utils/types';
import { format } from 'date-fns';

export default function BlogIndex() {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const [featuredBlogs, setFeaturedBlogs] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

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

                // Fetch regular and featured blogs in parallel
                const [postsRes, featuredRes] = await Promise.all([
                    axios.get(`${baseUrl}/blogs/`),
                    axios.get(`${baseUrl}/blogs/featured/`)
                ]);

                setBlogs(postsRes.data);
                setFeaturedBlogs(featuredRes.data);
            } catch (err: any) {
                console.error('Failed to fetch blogs:', err);
                setError('Failed to load blog posts. Please try again later.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8">
            {/* Hero Section */}
            <div className="max-w-7xl mx-auto text-center mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight mb-6"
                >
                    GradLeap Insights
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
                >
                    The latest thoughts, career advice, and tech insight from our expert mentors.
                    Navigate your future with confidence.
                </motion.p>
            </div>

            <div className="max-w-7xl mx-auto">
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
                    <>
                        {/* Featured Posts Section */}
                        {featuredBlogs.length > 0 && (
                            <div className="mb-20">
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                                    <span className="w-8 h-1 bg-primary rounded-full"></span>
                                    Featured Stories
                                </h2>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                                    {/* Primary Featured Post (Large) */}
                                    <motion.article
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="group relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border border-slate-100 dark:border-slate-800 lg:col-span-1 lg:row-span-2 aspect-square lg:aspect-auto"
                                    >
                                        <Link to={`/blog/${featuredBlogs[0].slug}`} className="block w-full h-full">
                                            <div className="absolute inset-0 bg-slate-900">
                                                <img
                                                    src={getAbsoluteImageUrl(featuredBlogs[0].cover_image)}
                                                    alt={featuredBlogs[0].title}
                                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-60"
                                                />
                                            </div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

                                            <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-end">
                                                <div className="mb-4">
                                                    <span className="px-4 py-1.5 bg-primary text-white text-xs font-black uppercase tracking-widest rounded-full shadow-lg">
                                                        {typeof featuredBlogs[0].category === 'object' ? (featuredBlogs[0].category as any).name : featuredBlogs[0].category}
                                                    </span>
                                                </div>
                                                <h3 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight group-hover:text-primary transition-colors">
                                                    {featuredBlogs[0].title}
                                                </h3>
                                                <p className="text-slate-200 text-sm sm:text-base line-clamp-2 sm:line-clamp-3 mb-6 hidden sm:block">
                                                    {featuredBlogs[0].excerpt}
                                                </p>
                                                <div className="flex items-center gap-4 text-sm font-medium text-slate-300">
                                                    <span>{featuredBlogs[0].author_name}</span>
                                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
                                                    <span>{format(new Date(featuredBlogs[0].created_at), 'MMM d, yyyy')}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.article>

                                    {/* Secondary Featured Posts (Stacked) */}
                                    {featuredBlogs.slice(1, 3).map((post, idx) => (
                                        <motion.article
                                            key={post.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 + (idx * 0.1) }}
                                            className="group flex flex-col sm:flex-row bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
                                        >
                                            <Link to={`/blog/${post.slug}`} className="flex w-full h-full">
                                                <div className="w-full sm:w-2/5 aspect-video sm:aspect-auto relative overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                                                    <img
                                                        src={getAbsoluteImageUrl(post.cover_image)}
                                                        alt={post.title}
                                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                                                    />
                                                </div>
                                                <div className="p-6 sm:p-8 flex flex-col justify-center flex-1">
                                                    <div className="mb-3">
                                                        <span className="text-primary text-xs font-black uppercase tracking-widest">
                                                            {typeof post.category === 'object' ? (post.category as any).name : post.category}
                                                        </span>
                                                    </div>
                                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                                        {post.title}
                                                    </h3>
                                                    <div className="mt-auto pt-4 flex items-center justify-between text-xs text-slate-500 font-medium">
                                                        <span>{post.author_name}</span>
                                                        <span>{format(new Date(post.created_at), 'MMM d, yyyy')}</span>
                                                    </div>
                                                </div>
                                            </Link>
                                        </motion.article>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Recent Posts Grid */}
                        {blogs.length === 0 ? (
                            <div className="text-center py-24 text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
                                No posts found. Check back soon!
                            </div>
                        ) : (
                            <div>
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                                    <span className="w-8 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
                                    Latest Articles
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {blogs.map((post, index) => (
                                        <motion.article
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            key={post.id}
                                            className="group flex flex-col bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
                                        >
                                            <Link to={`/blog/${post.slug}`} className="flex-1 flex flex-col">
                                                {/* Image Container with Hover Zoom */}
                                                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                                                    <img
                                                        src={getAbsoluteImageUrl(post.cover_image)}
                                                        alt={post.title}
                                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                                                    />
                                                    {/* Category Badge */}
                                                    <div className="absolute top-4 left-4">
                                                        <span className="px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-primary text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                                                            {typeof post.category === 'object' ? (post.category as any).name : post.category}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Content Container */}
                                                <div className="flex-1 flex flex-col p-6 lg:p-8">
                                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                                        {post.title}
                                                    </h2>
                                                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-3 flex-1">
                                                        {post.excerpt}
                                                    </p>

                                                    {/* Meta Footer */}
                                                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
                                                        <div>
                                                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                                                {post.author_name}
                                                            </p>
                                                            <p className="text-xs text-slate-500">
                                                                {format(new Date(post.created_at), 'MMM d, yyyy')}
                                                            </p>
                                                        </div>
                                                        <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                            <ArrowRight size={16} className="transform group-hover:translate-x-0.5 transition-transform" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </motion.article>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
