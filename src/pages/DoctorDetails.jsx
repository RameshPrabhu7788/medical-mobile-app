import React from 'react';
import { ChevronLeft, MoreHorizontal, Star, MessageSquare, MapPin } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const DoctorDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    // Mock data based on ID - in a real app fetch from API
    const doctor = {
        name: "Dr. Alexander Bennett, Ph.D.",
        specialty: "Dermato-Genetics",
        rating: 4.5,
        reviews: 40,
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop",
        about: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header with Background Image Area */}
            <div className="relative h-80 bg-gray-100">
                {/* Image would go here, using a gradient/color overlay for now to match style if valid image isn't clear or just branding */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white/90"></div>

                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10">
                    <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full text-gray-600 shadow-sm">
                        <ChevronLeft size={20} />
                    </button>
                    <h2 className="text-gray-800 font-bold text-lg">Doctor Info</h2>
                    <button className="p-2 bg-white rounded-full text-gray-600 shadow-sm">
                        <MoreHorizontal size={20} />
                    </button>
                </div>

                <div className="absolute bottom-0 left-0 right-0 flex justify-center translate-y-12">
                    <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg bg-gray-200">
                        <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>

            <div className="mt-16 px-6 pb-24 text-center">
                <h2 className="text-xl font-bold text-gray-800 mb-1">{doctor.name}</h2>
                <p className="text-primary text-sm font-medium mb-6">{doctor.specialty}</p>

                {/* Stats Row */}
                <div className="flex justify-center items-center gap-2 mb-8">
                    <div className="flex items-center gap-1 bg-primary text-white px-4 py-2 rounded-full">
                        <Star size={16} className="fill-white" />
                        <span className="font-bold">{doctor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 text-gray-600 px-4 py-2 rounded-full">
                        <MessageSquare size={16} />
                        <span className="font-bold">{doctor.reviews} Reviews</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    <button className="aspect-square rounded-2xl bg-blue-50 text-primary flex items-center justify-center">
                        <MapPin size={24} />
                    </button>
                    {/* Add other action buttons from UI */}
                    <button className="aspect-square rounded-2xl bg-blue-50 text-primary flex items-center justify-center font-bold text-xl">
                        @
                    </button>
                    <button className="aspect-square rounded-2xl bg-blue-50 text-primary flex items-center justify-center">
                        <MessageSquare size={24} />
                    </button>
                    <button className="aspect-square rounded-2xl bg-blue-50 text-primary flex items-center justify-center font-bold text-xl">
                        ...
                    </button>
                </div>

                <div className="text-left">
                    <h3 className="font-bold text-gray-800 mb-2">Profile</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">
                        {doctor.about} <span className="text-primary font-bold">Read more</span>
                    </p>
                </div>

                <Button className="mt-4">Make an Appointment</Button>
            </div>
        </div>
    );
};

export default DoctorDetails;
