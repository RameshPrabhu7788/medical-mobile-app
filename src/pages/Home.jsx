import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Settings, Search, Stethoscope, Heart, SlidersHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import DoctorCard from '../components/DoctorCard';

const Home = () => {
    const [selectedDate, setSelectedDate] = useState(11); // Mock selected date

    const dates = [
        { day: 'MON', date: 9 },
        { day: 'TUE', date: 10 },
        { day: 'WED', date: 11 },
        { day: 'THU', date: 12 },
        { day: 'FRI', date: 13 },
        { day: 'SAT', date: 14 },
    ];

    const doctors = [
        {
            id: 1,
            name: "Dr. Olivia Turner, M.D.",
            specialty: "Dermato-Endocrinology",
            rating: 5,
            reviews: 60,
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 2,
            name: "Dr. Alexander Bennett, Ph.D.",
            specialty: "Dermato-Genetics",
            rating: 4.5,
            reviews: 40,
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 3,
            name: "Dr. Sophia Martinez, Ph.D.",
            specialty: "Cosmetic Bioengineering",
            rating: 5,
            reviews: 150,
            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 4,
            name: "Dr. Michael Davidson, M.D.",
            specialty: "Nano Dermatology",
            rating: 4.8,
            reviews: 90,
            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop"
        }
    ];

    return (
        <div className="p-6 pb-24">
            {/* Header */}
            <header className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2080&auto=format&fit=crop" alt="User" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <p className="text-primary text-xs font-medium">Hi, Welcome Back</p>
                        <h2 className="text-gray-800 font-bold text-lg">John Doe</h2>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-gray-100 p-2 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
                        <Bell size={20} />
                    </button>
                    <button className="bg-gray-100 p-2 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
                        <Settings size={20} />
                    </button>
                </div>
            </header>

            {/* Search & Categories */}
            <div className="flex gap-4 items-center mb-8">
                <Link to="/doctors" className="flex flex-col items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm text-primary flex items-center justify-center">
                        <Stethoscope size={24} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-primary font-medium">Doctors</span>
                </Link>
                <Link to="/favorites" className="flex flex-col items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm text-gray-400 flex items-center justify-center">
                        <Heart size={24} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">Favorite</span>
                </Link>

                <div className="flex-1 relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <SlidersHorizontal size={20} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full bg-blue-50/50 rounded-2xl py-4 pl-12 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-gray-400"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                        <Search size={20} />
                    </div>
                </div>
            </div>


            {/* Calendar Strip - Horizontal Scroll */}
            <div className="mb-8">
                <div className="flex justify-between items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                    {dates.map((item) => {
                        const isSelected = item.date === selectedDate;
                        return (
                            <button
                                key={item.date}
                                onClick={() => setSelectedDate(item.date)}
                                className={`flex flex-col items-center justify-center min-w-[3rem] h-16 rounded-2xl transition-all duration-300 ${isSelected
                                        ? 'bg-primary text-white shadow-lg shadow-blue-200 scale-110'
                                        : 'bg-white text-gray-800'
                                    }`}
                            >
                                <span className="text-xl font-bold">{item.date}</span>
                                <span className={`text-[10px] uppercase font-bold ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>{item.day}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Up Next Card */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">11 Wednesday - Today</h3>
                </div>

                <div className="bg-blue-50/50 rounded-3xl p-6 relative overflow-hidden flex gap-4">
                    <div className="flex-1 z-10">
                        <h2 className="text-primary font-bold text-lg mb-1">Dr. Olivia Turner, M.D.</h2>
                        <p className="text-gray-500 text-xs mb-6 w-3/4 leading-relaxed">Treatment and prevention of acne and photodermatitis.</p>

                        <div className="flex items-center text-xs text-primary font-bold gap-4 relative">
                            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-primary/20 border-t border-dashed border-primary/40 -z-10"></div>
                            <span className="bg-blue-50 pr-2 z-10">9 AM</span>
                            <span className="bg-blue-50 px-2 z-10">10 AM</span>
                            <span className="bg-blue-50 pl-2 z-10">11 AM</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Doctor List */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    {/* Can add title here if needed, design doesn't show one explicitly but implies 'Doctors' list */}
                </div>
                <div className="space-y-4">
                    {doctors.map(doc => (
                        <Link to={`/doctor/${doc.id}`} key={doc.id}>
                            <DoctorCard {...doc} />
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
