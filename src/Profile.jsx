import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const Profile = () => {
    return (
        <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
            <Navbar />

            <main className="max-w-6xl mx-auto p-6 space-y-8">
                {/* 2. Header / Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-8"
                >
                    <div className="relative">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 p-1">
                            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                                <span className="text-4xl font-bold text-slate-300">USER</span>
                            </div>
                        </div>
                        <div className="absolute bottom-0 right-0 bg-green-500 w-8 h-8 rounded-full border-4 border-white"></div>
                    </div>

                    <div className="text-center md:text-left flex-grow">
                        <h1 className="text-3xl font-bold text-slate-800">Alex Explorer</h1>
                        <p className="text-slate-500 mb-4">📍 San Francisco, CA • Member since 2023</p>
                        <div className="flex justify-center md:justify-start gap-4">
                            <div className="bg-blue-50 px-6 py-3 rounded-2xl">
                                <p className="text-blue-600 font-bold text-xl">12</p>
                                <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">Countries</span>
                            </div>
                            <div className="bg-purple-50 px-6 py-3 rounded-2xl">
                                <p className="text-purple-600 font-bold text-xl">48</p>
                                <span className="text-xs text-purple-400 font-bold uppercase tracking-wider">Cities</span>
                            </div>
                            <div className="bg-orange-50 px-6 py-3 rounded-2xl">
                                <p className="text-orange-600 font-bold text-xl">1.2k</p>
                                <span className="text-xs text-orange-400 font-bold uppercase tracking-wider">Photos</span>
                            </div>
                        </div>
                    </div>

                    <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-800 transition">
                        Edit Profile
                    </button>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* 3. Upcoming Trips */}
                    <section className="md:col-span-2 space-y-6">
                        <h2 className="text-2xl font-bold flex items-center gap-3">
                            Upcoming Trips <span className="text-sm font-normal bg-green-100 text-green-700 px-3 py-1 rounded-full">2 booked</span>
                        </h2>

                        {[1, 2].map((i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.01 }}
                                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex gap-6 items-center group cursor-pointer"
                            >
                                <div className="w-24 h-24 rounded-xl bg-slate-200 overflow-hidden flex-shrink-0">
                                    <img src={`https://picsum.photos/seed/${i + 100}/200`} className="w-full h-full object-cover" alt="Trip" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition">Kyoto Spring Adventure</h3>
                                    <p className="text-slate-500 text-sm mb-2">March 15 - March 22, 2026</p>
                                    <div className="flex gap-2">
                                        <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">Flight Confirmed</span>
                                        <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">Hotel Booked</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </section>

                    {/* 4. Saved Destinations / Wishlist */}
                    <section className="space-y-6">
                        <h2 className="text-2xl font-bold">Wishlist</h2>
                        <div className="grid grid-cols-1 gap-4">
                            {['Santorini, Greece', 'Machu Picchu, Peru', 'Reykjavik, Iceland'].map((place, i) => (
                                <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                                        <span className="font-semibold text-slate-700">{place}</span>
                                    </div>
                                    <button className="text-slate-300 hover:text-pink-500">♥</button>
                                </div>
                            ))}
                            <button className="w-full py-3 rounded-xl border-2 border-dashed border-slate-200 text-slate-400 font-semibold hover:border-blue-300 hover:text-blue-500 transition">
                                + Add new destination
                            </button>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Profile;
