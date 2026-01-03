import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const MyTrips = () => {
    const [activeTab, setActiveTab] = useState('upcoming');
    const [filterRegion, setFilterRegion] = useState('All');
    const [sortBy, setSortBy] = useState('Date');

    // Mock Data
    const trips = [
        {
            id: 1,
            status: 'upcoming',
            destination: 'Kyoto, Japan',
            date: 'Oct 15 - Oct 22, 2025',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
            price: 1800,
            region: 'Asia',
            duration: '7 Days'
        },
        {
            id: 2,
            status: 'completed',
            destination: 'Paris, France',
            date: 'Sept 10 - Sept 15, 2025',
            image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
            price: 2400,
            region: 'Europe',
            duration: '5 Days'
        },
        {
            id: 3,
            status: 'ongoing',
            destination: 'Bali, Indonesia',
            date: 'Now',
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
            price: 1200,
            region: 'Asia',
            duration: '10 Days'
        },
        {
            id: 4,
            status: 'upcoming',
            destination: 'New York, USA',
            date: 'Dec 01 - Dec 05, 2025',
            image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
            price: 2000,
            region: 'Americas',
            duration: '5 Days'
        },
        {
            id: 5,
            status: 'completed',
            destination: 'Cape Town, South Africa',
            date: 'Aug 01 - Aug 10, 2025',
            image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e27?auto=format&fit=crop&w=1200&q=80',
            price: 1500,
            region: 'Africa',
            duration: '10 Days'
        }
    ];

    const filteredTrips = trips
        .filter(t => t.status === activeTab)
        .filter(t => filterRegion === 'All' || t.region === filterRegion)
        .sort((a, b) => {
            if (sortBy === "Price") return a.price - b.price;
            if (sortBy === "Duration") return parseInt(a.duration) - parseInt(b.duration);
            return 0;
        });

    return (
        <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
            <Navbar />

            <main className="max-w-6xl mx-auto p-6 space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-8">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">My Trips</h1>
                        <p className="text-slate-500">Manage and view your travel history.</p>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-wrap gap-4">
                        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Region</span>
                            <select
                                value={filterRegion}
                                onChange={(e) => setFilterRegion(e.target.value)}
                                className="bg-transparent font-bold outline-none cursor-pointer"
                            >
                                <option value="All">All Regions</option>
                                <option value="Europe">Europe</option>
                                <option value="Asia">Asia</option>
                                <option value="Americas">Americas</option>
                                <option value="Africa">Africa</option>
                            </select>
                        </div>
                        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Sort</span>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="bg-transparent font-bold outline-none cursor-pointer"
                            >
                                <option value="Date">Date</option>
                                <option value="Price">Price</option>
                                <option value="Duration">Duration</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 p-1 bg-slate-200 rounded-xl w-fit">
                    {['ongoing', 'upcoming', 'completed'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-lg font-bold capitalize transition-all ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <motion.div layout className="grid grid-cols-1 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredTrips.map((trip) => (
                            <motion.div
                                key={trip.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-6 group hover:shadow-lg transition-all"
                            >
                                <div className="w-full md:w-64 h-48 rounded-2xl overflow-hidden flex-shrink-0">
                                    <img src={trip.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={trip.destination} />
                                </div>

                                <div className="flex-grow flex flex-col justify-between py-2">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-2xl font-bold text-slate-800">{trip.destination}</h3>
                                            {trip.status === 'ongoing' && (
                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">Live Now</span>
                                            )}
                                            {trip.status === 'upcoming' && (
                                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">In {trip.duration}</span>
                                            )}
                                            {trip.status === 'completed' && (
                                                <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Completed</span>
                                            )}
                                        </div>
                                        <p className="text-slate-500 font-medium mb-4">{trip.dates}</p>
                                        <div className="flex gap-4">
                                            <span className="text-sm font-semibold bg-slate-50 px-3 py-1 rounded-lg text-slate-600">Type: Leisure</span>
                                            <span className="text-sm font-semibold bg-slate-50 px-3 py-1 rounded-lg text-slate-600">{trip.region}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-100">
                                        <span className="text-2xl font-bold text-slate-900">{trip.price}</span>
                                        <div className="flex gap-3">
                                            <button className="px-6 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition border border-transparent hover:border-slate-200">View Itinerary</button>
                                            <button className="px-6 py-3 rounded-xl font-bold bg-blue-600 text-white hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                                                {trip.status === 'completed' ? 'Write Review' : 'Manage Booking'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {filteredTrips.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                            <div className="text-6xl mb-4">✈️</div>
                            <h3 className="text-xl font-bold text-slate-900">No trips found</h3>
                            <p className="text-slate-500 mb-6">You don't have any {activeTab} trips in this region.</p>
                            <Link to="/">
                                <button className="text-blue-600 font-bold hover:underline">Start planning a new adventure</button>
                            </Link>
                        </div>
                    )}
                </motion.div>
            </main>
        </div>
    );
};

export default MyTrips;
