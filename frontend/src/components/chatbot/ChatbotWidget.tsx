import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User, Bot, Loader2, Sparkles } from 'lucide-react';

interface ChatMessage {
    role: 'user' | 'model';
    parts: string[];
}

const ChatbotWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom of chat
    const scrollToBottom = () => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userText = input.trim();
        setInput('');

        // Add User Message optimistic update
        const newMessages: ChatMessage[] = [
            ...messages,
            { role: 'user', parts: [userText] }
        ];
        setMessages(newMessages);
        setIsLoading(true);

        try {
            // Setup payload sending history EXCLUDING the newest user message, which goes in 'message' field
            const payload = {
                message: userText,
                history: messages
            };

            const API_BASE = 'http://localhost:8000';
            const response = await axios.post(`${API_BASE}/api/chat/`, payload, {
                // Adjust headers if Authorization is needed (see your views.py permission_classes)
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            // Add AI reply
            setMessages(prev => [
                ...prev,
                { role: 'model', parts: [response.data.reply] }
            ]);
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [
                ...prev,
                { role: 'model', parts: ["Sorry, I am taking a quick break. Please try again in an hour."] }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* 1. Floating Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`fixed bottom-6 right-6 z-50 p-4 bg-primary text-white rounded-full shadow-2xl shadow-primary/30 flex items-center justify-center transition-opacity ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            >
                <MessageSquare size={28} />
            </motion.button>

            {/* 2. Chat Window UI */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9, transition: { duration: 0.2 } }}
                        className="fixed bottom-6 right-4 sm:right-6 z-[60] w-[calc(100vw-32px)] sm:w-[380px] h-[600px] max-h-[85vh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden will-change-transform"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 bg-primary text-white">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                    <Bot size={22} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-base leading-tight">LeapBot</h3>
                                    <p className="text-[11px] text-primary-50 opacity-80">AI Career Advisor</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Message Thread Feed */}
                        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth bg-slate-50 dark:bg-slate-950/50">

                            {/* Initial Greeting */}
                            {messages.length === 0 && (
                                <div className="flex flex-col items-center justify-center text-center h-full space-y-4 px-4 opacity-70">
                                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-2">
                                        <Bot size={32} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Hello there! 👋</p>
                                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">I am LeapBot. I can help you find courses, suggest career paths, or answer any platform questions!</p>
                                    </div>
                                </div>
                            )}

                            {/* Chat mapping */}
                            {messages.map((msg, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={idx}
                                    className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                                >
                                    {/* Avatar */}
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                                        {msg.role === 'user' ? <User size={14} /> : <Bot size={16} />}
                                    </div>

                                    {/* Bubble */}
                                    <div className={`p-3.5 sm:px-4 sm:py-3 text-sm leading-relaxed rounded-2xl max-w-[80%] break-words ${msg.role === 'user'
                                        ? 'bg-primary text-white rounded-tr-sm'
                                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-700 rounded-tl-sm'
                                        }`}>
                                        {msg.parts[0]}
                                    </div>
                                </motion.div>
                            ))}

                            {/* Loading State Bubble */}
                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    className="flex items-start gap-3 flex-row"
                                >
                                    <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
                                        <Bot size={16} />
                                    </div>
                                    <div className="px-5 py-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1.5 h-11">
                                        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.1 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                    </div>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} className="h-1" />
                        </div>

                        {/* Input Bar */}
                        <form onSubmit={handleSubmit} className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    disabled={isLoading}
                                    placeholder="Ask LeapBot anything..."
                                    className="w-full bg-slate-100 dark:bg-slate-800 border-none outline-none text-sm px-4 py-3.5 pr-14 rounded-2xl text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isLoading}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-primary text-white rounded-xl shadow-md disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none transition-all"
                                >
                                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className="translate-x-[1px] translate-y-[1px]" />}
                                </button>
                            </div>
                            <div className="mt-2 text-center">
                                <p className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold flex items-center justify-center gap-1">
                                    <Sparkles size={10} /> Powered by Gemini
                                </p>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ChatbotWidget;
