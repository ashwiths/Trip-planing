import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState("analytics");
    const [filterPeriod, setFilterPeriod] = useState("Month");

    // Mock Data for Charts
    const lineChartData = [20, 45, 30, 60, 55, 80, 70]; // Simple trend
    const barChartData = [40, 60, 35, 75];

    return (
        <div className="min-h-screen bg-[#111827] text-white font-sans selection:bg-blue-500 selection:text-white">
            <Navbar />

            <main className="max-w-7xl mx-auto p-6 space-y-8">
                {/* Header controls (Mock) */}
                <div className="flex flex-col md:flex-row justify-between gap-4 mt-6">
                    <input
                        type="text"
                        placeholder="Search bar ......"
                        className="bg-transparent border border-slate-600 rounded-lg px-4 py-2 w-full md:w-96 text-sm focus:border-blue-500 outline-none"
                    />
                    <div className="flex gap-2 text-sm font-bold">
                        <button className="px-4 py-2 border border-slate-600 rounded-lg hover:bg-slate-800 transition">Group by</button>
                        <button className="px-4 py-2 border border-slate-600 rounded-lg hover:bg-slate-800 transition">Filter</button>
                        <button className="px-4 py-2 border border-slate-600 rounded-lg hover:bg-slate-800 transition">Sort by...</button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-4 border-b border-slate-700 pb-1">
                    {['Manage Users', 'Popular Cities', 'Popular Activities', 'User Trends and Analytics'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab === 'User Trends and Analytics' ? 'analytics' : tab.toLowerCase().replace(' ', '-'))}
                            className={`px-6 py-3 rounded-t-lg font-bold transition-colors ${activeTab === (tab === 'User Trends and Analytics' ? 'analytics' : tab.toLowerCase().replace(' ', '-'))
                                ? 'bg-slate-800 text-blue-400 border-b-2 border-blue-400'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Main Content Area (Dashboard Look) */}
                <div className="bg-slate-200 text-slate-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden min-h-[80vh]">
                    {activeTab === 'analytics' && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-slate-300/50 p-8 rounded-3xl h-full"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 h-full">

                                {/* Top Section: List & Pie Chart */}
                                <div className="space-y-4">
                                    <h3 className="font-bold text-slate-700 mb-4">Regional Distribution</h3>
                                    {/* Mock List Items */}
                                    {[
                                        { label: "Asia", value: "35%", color: "bg-blue-500" },
                                        { label: "Europe", value: "30%", color: "bg-emerald-500" },
                                        { label: "Americas", value: "20%", color: "bg-slate-500" },
                                        { label: "Other", value: "15%", color: "bg-gray-400" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4 items-center">
                                            <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                                            <div className="flex-1 flex justify-between text-sm font-semibold">
                                                <span>{item.label}</span>
                                                <span>{item.value}</span>
                                            </div>
                                            <div className="h-2 bg-slate-300 rounded-full w-32 overflow-hidden">
                                                <div className={`h-full ${item.color}`} style={{ width: item.value }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-center flex-col">
                                    <h3 className="font-bold text-slate-700 mb-6">User Demographics</h3>
                                    {/* CSS Pie Chart */}
                                    <div className="w-56 h-56 rounded-full bg-[conic-gradient(#3b82f6_0deg_126deg,#10b981_126deg_234deg,#64748b_234deg_306deg,#9ca3af_306deg_360deg)] border-[8px] border-slate-200 relative shadow-xl hover:scale-105 transition-transform">
                                        <div className="absolute inset-0 m-16 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500 text-xl shadow-inner">Total<br />12.5k</div>
                                    </div>
                                </div>

                                {/* Bottom Section: Line Chart & Bar Chart */}
                                <div className="bg-white/40 p-6 rounded-2xl flex flex-col justify-between h-56 relative shadow-sm border border-white/50">
                                    <h3 className="font-bold text-slate-700 mb-2">Activity Growth</h3>
                                    {/* Simple SVG Line Chart */}
                                    <div className="flex-1 relative">
                                        <svg className="w-full h-full text-blue-600" viewBox="0 0 100 50" preserveAspectRatio="none">
                                            <polyline
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                points="0,40 10,35 20,45 30,20 40,25 50,15 60,30 70,10 80,15 90,5 100,20"
                                            />
                                            <g className="text-blue-500">
                                                {[40, 35, 45, 20, 25, 15, 30, 10, 15, 5, 20].map((y, i) => (
                                                    <circle key={i} cx={i * 10} cy={y} r="1.5" fill="currentColor" />
                                                ))}
                                            </g>
                                        </svg>
                                    </div>
                                    <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="font-bold text-slate-700">Revenue Stream</h3>
                                    <div className="flex items-end justify-between gap-2 h-40 bg-white/40 p-4 rounded-2xl border border-white/50">
                                        {[40, 70, 45, 90, 60, 85].map((h, i) => (
                                            <div key={i} className="w-full bg-blue-500 hover:bg-blue-600 transition-colors rounded-t-sm relative group" style={{ height: `${h}%` }}>
                                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                                    ${h * 100}k
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'manage-users' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden"
                        >
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                                    <tr>
                                        <th className="p-6 font-bold uppercase text-xs tracking-wider">User</th>
                                        <th className="p-6 font-bold uppercase text-xs tracking-wider">Role</th>
                                        <th className="p-6 font-bold uppercase text-xs tracking-wider">Status</th>
                                        <th className="p-6 font-bold uppercase text-xs tracking-wider">Last Active</th>
                                        <th className="p-6 font-bold uppercase text-xs tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {[
                                        { name: "John Doe", email: "john@example.com", role: "Admin", status: "Active", time: "2 mins ago" },
                                        { name: "Sarah Smith", email: "sarah@travel.com", role: "Editor", status: "Active", time: "1 hour ago" },
                                        { name: "Michael Brown", email: "m.brown@mail.com", role: "User", status: "Inactive", time: "3 days ago" },
                                        { name: "Emily White", email: "emily.w@design.co", role: "User", status: "Active", time: "5 hours ago" },
                                    ].map((user, i) => (
                                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                                            <td className="p-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">{user.name[0]}</div>
                                                    <div>
                                                        <p className="font-bold text-slate-900">{user.name}</p>
                                                        <p className="text-slate-500 text-sm">{user.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${user.role === 'Admin' ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 text-slate-600'}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="p-6">
                                                <span className={`flex items-center gap-2 text-sm font-bold ${user.status === 'Active' ? 'text-green-600' : 'text-slate-400'}`}>
                                                    <span className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="p-6 text-slate-500 font-medium text-sm">{user.time}</td>
                                            <td className="p-6 text-right">
                                                <button className="text-slate-400 hover:text-blue-600 font-bold px-3">Edit</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </motion.div>
                    )}

                    {activeTab === 'popular-cities' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { city: "Paris, France", visitors: "2.4M", trend: "+12%", bg: "from-blue-500 to-indigo-600" },
                                { city: "Kyoto, Japan", visitors: "1.8M", trend: "+8%", bg: "from-red-500 to-orange-600" },
                                { city: "New York, USA", visitors: "3.1M", trend: "+5%", bg: "from-slate-700 to-slate-900" },
                                { city: "Bali, Indonesia", visitors: "1.2M", trend: "+25%", bg: "from-emerald-500 to-teal-600" },
                            ].map((place, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`group relative p-8 rounded-[2.5rem] bg-gradient-to-br ${place.bg} text-white shadow-xl overflow-hidden cursor-pointer`}
                                >
                                    <div className="absolute top-0 right-0 p-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                                    <h3 className="text-3xl font-bold mb-2 relative z-10">{place.city}</h3>
                                    <div className="flex items-end gap-2 mb-8 relative z-10">
                                        <span className="text-5xl font-black">{place.visitors}</span>
                                        <span className="text-sm font-medium opacity-80 mb-2">visitors/yr</span>
                                    </div>
                                    <div className="flex justify-between items-center relative z-10">
                                        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl font-bold text-sm border border-white/10">
                                            Trending {place.trend} 📈
                                        </div>
                                        <button className="w-10 h-10 bg-white text-slate-900 rounded-full flex items-center justify-center font-bold hover:scale-110 transition-transform">→</button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'popular-activities' && (
                        <div className="grid grid-cols-1 gap-6">
                            {[
                                { name: "Scuba Diving", category: "Adventure", bookings: 12450, growth: 85, color: "bg-blue-500" },
                                { name: "City Walking Tours", category: "Culture", bookings: 8300, growth: 60, color: "bg-orange-500" },
                                { name: "Safari Expeditions", category: "Nature", bookings: 5600, growth: 45, color: "bg-green-500" },
                                { name: "Northern Lights", category: "Experience", bookings: 3200, growth: 30, color: "bg-purple-500" },
                            ].map((activity, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center pr-12 group hover:shadow-md transition-shadow"
                                >
                                    <div className={`w-16 h-16 rounded-xl ${activity.color} flex items-center justify-center text-white text-2xl font-bold mr-6 shadow-lg shadow-blue-50`}>
                                        {activity.name[0]}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-2">
                                            <h4 className="font-bold text-lg text-slate-800">{activity.name}</h4>
                                            <span className="font-bold text-slate-900">{activity.bookings.toLocaleString()} bookings</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${activity.color} rounded-full transition-all duration-1000 ease-out`}
                                                style={{ width: `${activity.growth}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    <div className="ml-12 text-right">
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Category</p>
                                        <span className="font-semibold text-slate-600 bg-slate-50 px-3 py-1 rounded-lg">{activity.category}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Legend / Info Box (Absolute positioned in wireframe, here kept responsive) */}
                <div className="fixed top-24 right-4 w-80 bg-slate-900/90 backdrop-blur-md p-6 rounded-xl border border-slate-700 text-xs text-slate-300 hidden xl:block shadow-2xl">
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-white font-bold mb-1">Manage User Section:</h3>
                            <p>This Section is responsible for the managing the users and their actions. This section will allow the admin the access to view all the trips made by the user.</p>
                        </div>
                        <div>
                            <h3 className="text-white font-bold mb-1">Popular cities:</h3>
                            <p>Lists all the popular cities where the users are visiting based on the current user trends.</p>
                        </div>
                        <div>
                            <h3 className="text-white font-bold mb-1">Popular Activities:</h3>
                            <p>List all the popular activities that the users are doing based on the current user trend data.</p>
                        </div>
                        <div>
                            <h3 className="text-white font-bold mb-1">User trends and Analytics:</h3>
                            <p>This section will major focus on the providing analysis across various points and give useful information to the user.</p>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminPanel;
