import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { motion } from 'framer-motion';

const SetPassword = () => {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Logic to set password would go here
        navigate('/home');
    };

    return (
        <div className="min-h-screen bg-white p-6 flex flex-col">
            <div className="flex items-center mb-8">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
                    <ChevronLeft size={24} />
                </button>
                <span className="ml-4 text-xl font-bold text-primary">Set Password</span>
            </div>

            <div className="flex-1">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>

                        <Button type="submit" className="mt-8">Create New Password</Button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default SetPassword;
