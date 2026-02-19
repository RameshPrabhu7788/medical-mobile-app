import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { motion } from 'framer-motion';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate login
        navigate('/home');
    };

    return (
        <div className="min-h-screen bg-white p-6 flex flex-col">
            <div className="flex items-center mb-8">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
                    <ChevronLeft size={24} />
                </button>
                <span className="ml-4 text-xl font-bold text-primary">Log In</span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-2xl font-bold text-primary mb-2">Welcome</h2>
                    <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Email or Mobile Number</label>
                            <Input
                                placeholder="example@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <div className="flex justify-end mt-2">
                                <Link to="/forgot-password" className="text-xs text-primary font-medium">Forget Password</Link>
                            </div>
                        </div>

                        <Button type="submit" className="mt-8">Log In</Button>

                        <div className="text-center text-gray-400 text-sm my-4">or sign up with</div>

                        <div className="flex justify-center gap-4">
                            {/* Social Login Placeholders */}
                            <button type="button" className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl">G</button>
                            <button type="button" className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl">f</button>
                            <button type="button" className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl">FP</button>
                        </div>

                        <div className="text-center mt-8 text-sm text-gray-500">
                            Don't have an account? <Link to="/signup" className="text-primary font-bold">Sign Up</Link>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
