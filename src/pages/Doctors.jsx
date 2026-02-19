import React, { useState } from 'react';
import { ChevronLeft, Search, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import { motion } from 'framer-motion';

const Doctors = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('All');

    const categories = ["All", "General", "Dentist", "Nutritionist", "Neuro"];

    const doctors = [
        {
            id: 1,
            name: "Dr. Alexander Bennett, Ph.D.",
            specialty: "Dermato-Genetics",
            rating: 4.5,
            reviews: 40,
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 4,
            name: "Dr. Michael Davidson, M.D.",
            specialty: "Nano Dermatology",
            rating: 4.8,
            reviews: 90,
            image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop"
        },
        {
            id: 3,
            name: "Dr. Olivia Turner, M.D.",
            specialty: "Dermato-Endocrinology",
            rating: 5,
            reviews: 60,
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 5,
            name: "Dr. Sophia Martinez, Ph.D.",
            specialty: "Cosmetic Bioengineering",
            rating: 5,
            reviews: 150,
            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=2070&auto=format&fit=crop"
        }
    ];

    return (
        <div className="min-h-screen bg-white p-6 pb-24">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
                        <ChevronLeft size={24} />
                    </button>
                    <span className="ml-4 text-xl font-bold text-gray-800">Doctors</span>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 text-gray-400"><Search size={24} /></button>
                    <button className="p-2 text-gray-400"><SlidersHorizontal size={24} /></button>
                </div>
            </div>

            {/* Tabs / Chips */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar mb-6 pb-2">
                {categories.map((cat, index) => (
                    <button
                        key={index}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${filter === cat
                                ? 'bg-primary text-white shadow-md shadow-blue-200'
                                : 'bg-white text-gray-500 border border-gray-100'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {doctors.map(doc => (
                    <div key={doc.id} onClick={() => navigate(`/doctor/${doc.id}`)}>
                        <DoctorCard {...doc} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Doctors;
