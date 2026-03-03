import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, ArrowLeft, Calendar, UserRound, MessageCircle, Send } from 'lucide-react';
import { BlogPost, Comment } from '../../utils/types';
import { format } from 'date-fns';

export default function BlogDetail() {
    const { slug } = useParams<{ slug: string }>();
    const [blog, setBlog] = useState<BlogPost | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    // Comment Form State
    const [commentName, setCommentName] = useState('');
    const [commentContent, setCommentContent] = useState('');
    const [isSubmittingComment, setIsSubmittingComment] = useState(false);
    const [commentError, setCommentError] = useState('');
    const [commentSuccess, setCommentSuccess] = useState(false);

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
        const fetchBlogContent = async () => {
            try {
                const baseUrl = getBaseApiUrl();
                const response = await axios.get(`${baseUrl}/blogs/${slug}/`);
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

    const handleCommentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentName.trim() || !commentContent.trim()) return;

        setIsSubmittingComment(true);
        setCommentError('');
        setCommentSuccess(false);

        try {
            const baseUrl = getBaseApiUrl();
            const response = await axios.post(`${baseUrl}/blogs/${slug}/comments/`, {
                author_name: commentName,
                content: commentContent
            });

            // Optimistically append the new comment to the list
            if (blog) {
                setBlog({
                    ...blog,
                    comments: [response.data, ...(blog.comments || [])]
                });
            }

            setCommentSuccess(true);
            setCommentName('');
            setCommentContent('');

            // Hide success message after 3 seconds
            setTimeout(() => setCommentSuccess(false), 3000);
        } catch (err) {
            console.error('Failed to submit comment:', err);
            setCommentError('Failed to post comment. Please try again.');
        } finally {
            setIsSubmittingComment(false);
        }
    };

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
        <article className="min-h-screen bg-white dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8">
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
                        src={getAbsoluteImageUrl(blog.cover_image)}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* Content Section with Fixed Typography Colors */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="prose prose-lg max-w-none 
                    /* Light Mode: Simple Black */
                    text-black 
                    prose-headings:text-black 
                    prose-p:text-black
                    prose-strong:text-black
                    prose-li:text-black
                    
                    /* Dark Mode: Simple White */
                    dark:text-white 
                    dark:prose-headings:text-white
                    dark:prose-p:text-white
                    dark:prose-strong:text-white
                    dark:prose-li:text-white
                    
                    /* Formatting Only */
                    prose-headings:font-black 
                    prose-a:text-primary 
                    prose-img:rounded-3xl 
                    mx-auto mb-16"
                    dangerouslySetInnerHTML={{ __html: blog.content || '' }}
                />

                {/* --- COMMENTS SECTION --- */}
                <div className="border-t-2 border-slate-100 dark:border-slate-800 pt-16 mx-auto">
                    <div className="flex items-center gap-3 mb-10">
                        <MessageCircle className="w-8 h-8 text-primary" />
                        <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                            Discussion ({blog.comments?.length || 0})
                        </h3>
                    </div>

                    {/* Comment Form */}
                    <div className="bg-white dark:bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 mb-12 shadow-sm">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Leave a Comment</h4>

                        <form onSubmit={handleCommentSubmit} className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    required
                                    placeholder="Your Name"
                                    value={commentName}
                                    onChange={(e) => setCommentName(e.target.value)}
                                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-slate-900 dark:text-white"
                                />
                            </div>
                            <div>
                                <textarea
                                    required
                                    rows={4}
                                    placeholder="Share your thoughts..."
                                    value={commentContent}
                                    onChange={(e) => setCommentContent(e.target.value)}
                                    className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-slate-900 dark:text-white resize-none"
                                />
                            </div>

                            {commentError && (
                                <p className="text-red-500 text-sm font-medium">{commentError}</p>
                            )}

                            {commentSuccess && (
                                <p className="text-green-500 text-sm font-medium">Comment posted successfully!</p>
                            )}

                            <div className="flex justify-end pt-2">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={isSubmittingComment}
                                    type="submit"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 disabled:opacity-50 transition-all"
                                >
                                    {isSubmittingComment ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            Post Comment
                                            <Send size={18} />
                                        </>
                                    )}
                                </motion.button>
                            </div>
                        </form>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-6">
                        <AnimatePresence>
                            {blog.comments && blog.comments.length > 0 ? (
                                blog.comments.map((comment: Comment) => (
                                    <motion.div
                                        key={comment.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                    {comment.author_name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 dark:text-white">{comment.author_name}</p>
                                                    <p className="text-xs text-slate-500">{format(new Date(comment.created_at), 'MMMM d, yyyy')}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                                            {comment.content}
                                        </p>
                                    </motion.div>
                                ))
                            ) : (
                                <p className="text-center text-slate-500 py-8">No comments yet. Be the first to start the discussion!</p>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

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
