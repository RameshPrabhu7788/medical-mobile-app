import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const Splash = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/login'); // Will navigate to login after 3 seconds
        }, 3000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="min-h-screen bg-primary flex flex-col items-center justify-center text-white relative overflow-hidden">
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex flex-col items-center"
            >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-primary">
                        {/* Placeholder for the leaf icon, using Plus for now as a base structure but styled to look somewhat similar */}
                        <Plus size={48} strokeWidth={4} />
                    </div>
                </div>
                <h1 className="text-3xl font-light tracking-wider">Skin</h1>
                <h1 className="text-3xl font-bold tracking-wider">Firts</h1>
                <p className="text-xs uppercase tracking-widest mt-2 opacity-80">Dermatology Center</p>
            </motion.div>
        </div>
    );
};

export default Splash;
