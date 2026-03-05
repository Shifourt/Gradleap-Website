import React, { useState, useEffect } from 'react';
import { Bookmark, Trash2, Plus, X, Clock } from 'lucide-react';
import { storage } from '../../utils/storage';
import { formatDateTime } from '../../utils/format';

interface BookmarkData {
    id: string;
    page: number;
    note: string;
    date: number;
}

interface PDFBookmarksProps {
    bookTitle: string;
    currentPage: number;
    onGoToPage: (page: number) => void;
    isOpen: boolean;
    onClose: () => void;
}

const PDFBookmarks: React.FC<PDFBookmarksProps> = ({ bookTitle, currentPage, onGoToPage, isOpen, onClose }) => {
    const storageKey = `gradleap_bookmarks_${bookTitle.replace(/\s/g, '_')}`;
    const [bookmarks, setBookmarks] = useState<BookmarkData[]>([]);
    const [newNote, setNewNote] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    // Load bookmarks on mount
    useEffect(() => {
        const saved = storage.get(storageKey);
        if (saved) {
            setBookmarks(JSON.parse(saved));
        }
    }, [storageKey]);

    // Save to local storage whenever bookmarks change
    useEffect(() => {
        storage.set(storageKey, JSON.stringify(bookmarks));
    }, [bookmarks, storageKey]);

    const addBookmark = (e: React.FormEvent) => {
        e.preventDefault();
        const newBookmark: BookmarkData = {
            id: Date.now().toString(),
            page: currentPage,
            note: newNote.trim() || `Marked Page ${currentPage}`,
            date: Date.now(),
        };

        // Sort so newest markers are at the top
        setBookmarks(prev => [newBookmark, ...prev].sort((a, b) => b.date - a.date));
        setNewNote('');
        setIsAdding(false);
    };

    const removeBookmark = (id: string) => {
        setBookmarks(prev => prev.filter(b => b.id !== id));
    };

    const isCurrentPageBookmarked = bookmarks.some(b => b.page === currentPage);

    if (!isOpen) return null;

    return (
        <div className="absolute right-0 top-16 bottom-20 w-80 bg-slate-900 border-l border-white/10 shadow-2xl z-40 flex flex-col animate-in slide-in-from-right-8 duration-300">

            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-950/50">
                <h3 className="text-white font-black uppercase tracking-widest text-xs flex items-center gap-2">
                    <Bookmark size={14} className="text-primary" />
                    Saved Markers
                </h3>
                <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                    <X size={18} />
                </button>
            </div>

            {/* Add Marker Area */}
            <div className="p-4 border-b border-white/5 bg-slate-900/50">
                {!isAdding ? (
                    <button
                        onClick={() => setIsAdding(true)}
                        className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${isCurrentPageBookmarked
                            ? 'bg-primary/20 text-primary border border-primary/30 cursor-default'
                            : 'bg-white/5 text-white hover:bg-primary hover:text-white'
                            }`}
                        disabled={isCurrentPageBookmarked}
                    >
                        {isCurrentPageBookmarked ? 'Page Already Marked' : <><Plus size={16} /> Mark Page {currentPage}</>}
                    </button>
                ) : (
                    <form onSubmit={addBookmark} className="space-y-3 animate-in fade-in zoom-in-95">
                        <input
                            type="text"
                            autoFocus
                            placeholder="Add a quick note... (e.g. Stop here)"
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 text-white text-sm rounded-lg px-3 py-2 outline-none focus:border-primary transition-colors"
                        />
                        <div className="flex gap-2">
                            <button type="button" onClick={() => setIsAdding(false)} className="flex-1 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors">Cancel</button>
                            <button type="submit" className="flex-1 py-2 bg-primary text-white rounded-lg text-xs font-bold uppercase tracking-wider">Save</button>
                        </div>
                    </form>
                )}
            </div>

            {/* Markers List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                {bookmarks.length === 0 ? (
                    <div className="text-center text-slate-500 mt-10 text-xs font-medium">
                        No markers saved yet.<br />Drop a pin to save your spot!
                    </div>
                ) : (
                    bookmarks.map(bm => (
                        <div key={bm.id} className="bg-slate-950 rounded-xl p-3 border border-white/5 group hover:border-primary/30 transition-colors">
                            <div className="flex items-start justify-between gap-2 mb-2">
                                <button
                                    onClick={() => { onGoToPage(bm.page); onClose(); }}
                                    className="text-left flex-1"
                                >
                                    <span className="text-primary font-black text-xs uppercase tracking-widest block mb-1">
                                        Page {bm.page}
                                    </span>
                                    <p className="text-white text-sm font-medium leading-snug break-words">
                                        {bm.note}
                                    </p>
                                </button>
                                <button
                                    onClick={() => removeBookmark(bm.id)}
                                    className="text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1"
                                    title="Delete Marker"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                            <div className="flex items-center gap-1 text-[9px] text-slate-600 uppercase font-bold tracking-widest">
                                <Clock size={10} />
                                {formatDateTime(bm.date)}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default PDFBookmarks;