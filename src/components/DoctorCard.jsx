import React from 'react';
import { Star, MessageSquare, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorCard = ({ name, specialty, rating, reviews, image }) => {
    return (
        <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-blue-50/50 p-4 rounded-3xl flex items-center gap-4 mb-4"
        >
            <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                <img src={image} alt={name} className="w-full h-full object-cover" />
            </div>

            <div className="flex-1">
                <h3 className="text-primary font-bold text-sm">{name}</h3>
                <p className="text-gray-500 text-xs mb-2">{specialty}</p>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg shadow-sm">
                        <Star size={12} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-xs font-bold text-gray-700">{rating}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg shadow-sm">
                        <MessageSquare size={12} className="text-gray-400" />
                        <span className="text-xs font-bold text-gray-700">{reviews}</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-2">
                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm">
                    <span className="text-sm font-bold">?</span>
                </button>
                <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-primary shadow-sm">
                    <Heart size={16} className="fill-current" />
                </button>
            </div>
        </motion.div>
    );
};

export default DoctorCard;
