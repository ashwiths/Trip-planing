import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const SearchPage = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [category, setCategory] = useState("All"); // All, City, Activity
    const [filterPrice, setFilterPrice] = useState(5000);
    const [sortBy, setSortBy] = useState("Recommended");
    const [groupBy, setGroupBy] = useState("None"); // None, Region

    // Mock Data
    const items = [
        { id: 1, type: 'City', title: 'Kyoto', region: 'Asia', price: 1800, rating: 5.0, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80', description: 'Ancient traditions meet modern life.' },
        { id: 2, type: 'Activity', title: 'Scuba Diving', region: 'Oceania', price: 150, rating: 4.8, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80', description: 'Explore the Great Barrier Reef.' },
        { id: 3, type: 'City', title: 'Paris', region: 'Europe', price: 2400, rating: 4.7, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80', description: 'The city of lights and love.' },
        { id: 4, type: 'Activity', title: 'Safari', region: 'Africa', price: 3000, rating: 4.9, image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80', description: 'Wildlife adventure in the Savannah.' },
        { id: 5, type: 'City', title: 'New York', region: 'Americas', price: 2000, rating: 4.6, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80', description: 'The concrete jungle that never sleeps.' },
        { id: 6, type: 'Activity', title: 'Northern Lights', region: 'Europe', price: 400, rating: 5.0, image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80', description: 'Magical aurora borealis experience.' },
    ];

    // Filtering & Sorting Logic
    const filteredItems = items
        .filter(item => (category === "All" || item.type === category))
        .filter(item => item.price <= filterPrice)
        .filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.description.toLowerCase().includes(searchTerm.toLowerCase()))
        .sort((a, b) => {
            if (sortBy === "Price Low-High") return a.price - b.price;
            if (sortBy === "Price High-Low") return b.price - a.price;
            if (sortBy === "Rating") return b.rating - a.rating;
            return 0; // Recommended default
        });

    // Grouping Logic
    const groupedItems = groupBy === "None"
        ? { "Results": filteredItems }
        : filteredItems.reduce((acc, item) => {
            (acc[item.region] = acc[item.region] || []).push(item);
            return acc;
        }, {});

    return (
        <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
            <Navbar />

            <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)]">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-80 bg-white p-6 border-r border-slate-200 overflow-y-auto z-40">
                    <h2 className="text-xl font-bold mb-6">Filters</h2>

                    {/* Search */}
                    <div className="mb-8">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Search</label>
                        <input
                            type="text"
                            placeholder="City or Activity..."
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Type Category */}
                    <div className="mb-8">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Type</label>
                        <div className="flex gap-2">
                            {['All', 'City', 'Activity'].map(t => (
                                <button
                                    key={t}
                                    onClick={() => setCategory(t)}
                                    className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${category === t ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Price Range */}
                    <div className="mb-8">
                        <div className="flex justify-between mb-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Max Price</label>
                            <span className="font-bold text-blue-600">${filterPrice}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="5000"
                            step="100"
                            value={filterPrice}
                            onChange={(e) => setFilterPrice(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-blue-600"
                        />
                    </div>

                    {/* Sort & Group */}
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Sort By</label>
                            <select
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-semibold cursor-pointer"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="Recommended">Recommended</option>
                                <option value="Price Low-High">Price: Low to High</option>
                                <option value="Price High-Low">Price: High to Low</option>
                                <option value="Rating">Top Rated</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Group By</label>
                            <select
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-semibold cursor-pointer"
                                value={groupBy}
                                onChange={(e) => setGroupBy(e.target.value)}
                            >
                                <option value="None">None</option>
                                <option value="Region">Region</option>
                            </select>
                        </div>
                    </div>
                </aside>

                {/* Results Area */}
                <main className="flex-1 p-6 md:p-10 bg-[#f8fafc] overflow-y-auto">
                    <div className="max-w-5xl mx-auto space-y-12">
                        {Object.keys(groupedItems).map((group, index) => (
                            <div key={group}>
                                {groupBy !== "None" && (
                                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                        {group} <span className="text-sm font-normal text-slate-400 bg-white border border-slate-200 px-2 py-1 rounded-full">{groupedItems[group].length}</span>
                                    </h2>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <AnimatePresence>
                                        {groupedItems[group].map((item) => (
                                            <motion.div
                                                layout
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                key={item.id}
                                                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all cursor-pointer group"
                                            >
                                                <div className="h-48 relative overflow-hidden">
                                                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider z-10">
                                                        {item.type}
                                                    </div>
                                                    <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
                                                </div>
                                                <div className="p-6">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h3 className="font-bold text-xl text-slate-800">{item.title}</h3>
                                                        <div className="flex items-center gap-1 text-sm font-bold text-amber-500">
                                                            <span>★</span> {item.rating}
                                                        </div>
                                                    </div>
                                                    <p className="text-slate-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                                                    <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                                                        <span className="font-bold text-lg text-blue-600">${item.price}</span>
                                                        <Link to={`/explore/${item.id}`}>
                                                            <button className="text-sm font-bold text-slate-400 hover:text-slate-800 transition">View Details →</button>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                        ))}

                        {filteredItems.length === 0 && (
                            <div className="col-span-full text-center py-20">
                                <p className="text-2xl font-bold text-slate-300">No results found</p>
                                <p className="text-slate-400">Try adjusting your filters.</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default SearchPage;
