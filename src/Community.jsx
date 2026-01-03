import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';

const Community = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterType, setFilterType] = useState("All"); // All, Review, Question, Tip, Meetup
    const [sortBy, setSortBy] = useState("Latest"); // Latest, Popular
    const [groupBy, setGroupBy] = useState("None"); // None, Destination

    // Mock Data
    const posts = [
        { id: 1, type: 'Review', title: 'Hidden Gem in Kyoto!', author: 'TravelerJane', content: 'Found the most amazing tea house near Arashiyama. You must visit...', destination: 'Kyoto, Japan', likes: 24, comments: 5, date: '2025-10-15', tags: ['Food', 'Culture'] },
        { id: 2, type: 'Question', title: 'Best time to visit Iceland?', author: 'IceSeeker', content: 'Planning a trip next year. Is September too late for hiking?', destination: 'Reykjavik, Iceland', likes: 12, comments: 8, date: '2025-10-18', tags: ['Advice', 'Weather'] },
        { id: 3, type: 'Tip', title: 'Paris Metro Hack', author: 'CitySlicker', content: 'Save money by buying a Navigo weekly pass instead of single tickets!', destination: 'Paris, France', likes: 156, comments: 22, date: '2025-10-10', tags: ['Budget', 'Transport'] },
        { id: 4, type: 'Meetup', title: 'Safari Group for Dec', author: 'WildOne', content: 'Looking for 2 more people to join our jeep safari in Serengeti to split costs.', destination: 'Serengeti, Tanzania', likes: 8, comments: 4, date: '2025-10-20', tags: ['Group', 'Adventure'] },
        { id: 5, type: 'Review', title: 'Scuba Diving Great Barrier Reef', author: 'DeepBlue', content: 'Visibility was incredible. Saw so many sharks!', destination: 'Great Barrier Reef, Australia', likes: 89, comments: 12, date: '2025-09-28', tags: ['Adventure', 'Nature'] },
        { id: 6, type: 'Tip', title: 'Avoiding crowds in Rome', author: 'HistoryBuff', content: 'Visit the Vatican Museum on Tuesday afternoons. Trust me.', destination: 'Rome, Italy', likes: 45, comments: 10, date: '2025-10-05', tags: ['Crowds', 'Guide'] },
    ];

    // Logic
    const filteredPosts = posts
        .filter(post => filterType === "All" || post.type === filterType)
        .filter(post => post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.content.toLowerCase().includes(searchTerm.toLowerCase()) || post.destination.toLowerCase().includes(searchTerm.toLowerCase()))
        .sort((a, b) => {
            if (sortBy === "Popular") return b.likes - a.likes;
            // Latest default
            return new Date(b.date) - new Date(a.date);
        });

    const groupedPosts = groupBy === "None"
        ? { "Feed": filteredPosts }
        : filteredPosts.reduce((acc, post) => {
            (acc[post.destination] = acc[post.destination] || []).push(post);
            return acc;
        }, {});

    const typeColors = {
        'Review': 'bg-purple-100 text-purple-700',
        'Question': 'bg-orange-100 text-orange-700',
        'Tip': 'bg-green-100 text-green-700',
        'Meetup': 'bg-blue-100 text-blue-700'
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
            <Navbar />

            <main className="max-w-6xl mx-auto p-6 space-y-8">
                {/* Header & Controls */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8 mt-4">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">Community Hub</h1>
                        <p className="text-slate-500">Share your journey, ask questions, and connect with fellow travelers.</p>
                    </div>

                    <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center gap-2">
                        <span>✎</span> Create Post
                    </button>
                </div>

                {/* Filters Bar */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col lg:flex-row gap-6 items-center">
                    <div className="flex-1 w-full">
                        <div className="relative">
                            <span className="absolute left-3 top-3 text-slate-400">🔍</span>
                            <input
                                type="text"
                                placeholder="Search for destinations, topics..."
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-blue-100"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex gap-4 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="p-3 bg-slate-50 rounded-xl font-semibold text-slate-600 outline-none cursor-pointer hover:bg-slate-100"
                        >
                            <option value="All">All Types</option>
                            <option value="Review">Reviews</option>
                            <option value="Question">Questions</option>
                            <option value="Tip">Tips</option>
                            <option value="Meetup">Meetups</option>
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="p-3 bg-slate-50 rounded-xl font-semibold text-slate-600 outline-none cursor-pointer hover:bg-slate-100"
                        >
                            <option value="Latest">Latest</option>
                            <option value="Popular">Most Popular</option>
                        </select>

                        <select
                            value={groupBy}
                            onChange={(e) => setGroupBy(e.target.value)}
                            className="p-3 bg-slate-50 rounded-xl font-semibold text-slate-600 outline-none cursor-pointer hover:bg-slate-100"
                        >
                            <option value="None">No Grouping</option>
                            <option value="Destination">Group by Destination</option>
                        </select>
                    </div>
                </div>

                {/* Content Feed */}
                <div className="space-y-12">
                    {Object.keys(groupedPosts).map((group) => (
                        <div key={group}>
                            {groupBy !== "None" && (
                                <h2 className="text-2xl font-bold mb-6 sticky top-20 z-10 bg-[#f8fafc]/90 backdrop-blur py-2 border-b border-slate-200">
                                    {group}
                                </h2>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <AnimatePresence>
                                    {groupedPosts[group].map((post) => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            key={post.id}
                                            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer"
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                                                        {post.author[0]}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-800 text-sm">{post.author}</p>
                                                        <p className="text-xs text-slate-400">{post.date}</p>
                                                    </div>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${typeColors[post.type]}`}>
                                                    {post.type}
                                                </span>
                                            </div>

                                            <h3 className="font-bold text-xl mb-2 text-slate-800">{post.title}</h3>
                                            <p className="text-slate-600 mb-4 line-clamp-3 leading-relaxed">{post.content}</p>

                                            <div className="flex flex-wrap gap-2 mb-6">
                                                {post.tags.map(tag => (
                                                    <span key={tag} className="text-xs font-semibold bg-slate-50 text-slate-500 px-2 py-1 rounded-md">#{tag}</span>
                                                ))}
                                            </div>

                                            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                                <div className="flex gap-4 text-slate-500 text-sm font-bold">
                                                    <button className="flex items-center gap-1 hover:text-red-500 transition">
                                                        <span>❤️</span> {post.likes}
                                                    </button>
                                                    <button className="flex items-center gap-1 hover:text-blue-500 transition">
                                                        <span>💬</span> {post.comments}
                                                    </button>
                                                </div>
                                                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">{post.destination}</span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    ))}

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-2xl font-bold text-slate-300">No posts found</p>
                            <p className="text-slate-400">Be the first to share something!</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Community;
