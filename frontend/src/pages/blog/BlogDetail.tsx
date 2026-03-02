import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft, Calendar, UserRound } from 'lucide-react';
import { BlogPost } from '../../utils/types';
import { format } from 'date-fns';

export default function BlogDetail() {
    const { slug } = useParams<{ slug: string }>();
    const [blog, setBlog] = useState<BlogPost | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBlogContent = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_SERVICES_API_URL}/api/blogs/${slug}/`);
                setBlog(response.data);
            } catch (err: any) {
                console.error('Failed to fetch blog post:', err);
                setError('Failed to load article. It may have been removed or the URL is incorrect.');
            } finally {
                setIsLoading(false);
            }
        };

        if (slug) {
            fetchBlogContent();
        }
    }, [slug]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center space-y-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-slate-500 font-medium">Loading article...</p>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-8 rounded-3xl max-w-lg mx-auto">
                    <h2 className="text-2xl font-bold mb-4">Post Not Found</h2>
                    <p className="mb-6">{error || "We couldn't locate this blog post."}</p>
                    <Link
                        to="/blog"
                        className="inline-flex items-center space-x-2 bg-red-100 dark:bg-red-900/40 px-6 py-3 rounded-full hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors"
                    >
                        <ArrowLeft size={18} />
                        <span className="font-semibold text-sm tracking-wide">Back to All Posts</span>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <article className="min-h-screen bg-slate-50 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">

                {/* Navigation */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-12"
                >
                    <Link
                        to="/blog"
                        className="inline-flex items-center space-x-2 text-sm font-semibold text-slate-500 hover:text-primary transition-colors group"
                    >
                        <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
                        <span>Back to Insights</span>
                    </Link>
                </motion.div>

                {/* Header Section */}
                <header className="mb-12 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6"
                    >
                        <span className="px-4 py-1.5 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest rounded-full">
                            {typeof blog.category === 'object' ? (blog.category as any).name : blog.category}
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-8"
                    >
                        {blog.title}
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm text-slate-600 dark:text-slate-400 font-medium"
                    >
                        <div className="flex items-center gap-2">
                            <UserRound className="w-5 h-5 text-primary" />
                            <span>{blog.author_name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-primary" />
                            <span>{format(new Date(blog.created_at), 'MMMM d, yyyy')}</span>
                        </div>
                    </motion.div>
                </header>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="relative aspect-video w-full rounded-3xl overflow-hidden mb-16 shadow-2xl shadow-primary/5 bg-slate-200 dark:bg-slate-800"
                >
                    <img
                        src={blog.cover_image}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* Content Section utilizing Typography plugin */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="prose prose-lg prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-a:text-primary prose-img:rounded-2xl mx-auto"
                    dangerouslySetInnerHTML={{ __html: blog.content || '' }}
                />

                {/* Footer Navigation */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 pt-10 border-t-2 border-slate-100 dark:border-slate-800 flex justify-center"
                >
                    <Link
                        to="/blog"
                        className="inline-flex items-center space-x-3 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:bg-primary dark:hover:bg-primary hover:text-white dark:hover:text-white transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-primary/30"
                    >
                        <ArrowLeft size={20} />
                        <span>Read More Insights</span>
                    </Link>
                </motion.div>

            </div>
        </article>
    );
}
