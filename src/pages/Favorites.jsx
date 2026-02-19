import React, { useState } from 'react';
import { ChevronLeft, Search, Heart, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';

const Favorites = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Doctors');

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
            id: 5,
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

    const services = [
        "Dermato-Endocrinology",
        "Cosmetic Bioengineering",
        "Dermato-Genetics",
        "Solar Dermatology",
        "Dermato-Endocrinology" // Duplicate for list length
    ];

    return (
        <div className="min-h-screen bg-white p-6 pb-24">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
                        <ChevronLeft size={24} />
                    </button>
                    <span className="ml-4 text-xl font-bold text-gray-800">Favorite</span>
                </div>
                <button className="p-2 text-gray-400"><Search size={24} /></button>
            </div>

            {/* Tabs */}
            <div className="flex bg-gray-100 rounded-full p-1 mb-8">
                <button
                    onClick={() => setActiveTab('Doctors')}
                    className={`flex-1 py-3 rounded-full text-sm font-bold transition-all ${activeTab === 'Doctors' ? 'bg-primary text-white shadow-md' : 'text-gray-500'}`}
                >
                    Doctors
                </button>
                <button
                    onClick={() => setActiveTab('Services')}
                    className={`flex-1 py-3 rounded-full text-sm font-bold transition-all ${activeTab === 'Services' ? 'bg-primary text-white shadow-md' : 'text-gray-500'}`}
                >
                    Services
                </button>
            </div>

            {activeTab === 'Doctors' ? (
                <div className="space-y-4">
                    {doctors.map(doc => (
                        <div key={doc.id} onClick={() => navigate(`/doctor/${doc.id}`)}>
                            <DoctorCard {...doc} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-3">
                    {services.map((service, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-blue-50/50 p-4 rounded-2xl">
                            <div className="flex items-center gap-3">
                                <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                                    <Heart size={16} className="fill-current" />
                                </button>
                                <span className="font-bold text-primary text-sm">{service}</span>
                            </div>
                            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                                <CheckCircle2 size={14} />
                            </div>
                        </div>
                    ))}
                    <button className="w-full py-4 mt-6 text-center text-blue-300 font-medium">
                        looking doctors
                    </button>
                </div>
            )}
        </div>
    );
};

export default Favorites;
