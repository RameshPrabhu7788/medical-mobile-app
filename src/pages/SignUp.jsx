import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { motion } from 'framer-motion';

const SignUp = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        password: '',
        email: '',
        mobile: '',
        dob: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSignUp = (e) => {
        e.preventDefault();
        navigate('/set-password');
    };

    return (
        <div className="min-h-screen bg-white p-6 flex flex-col">
            <div className="flex items-center mb-6">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
                    <ChevronLeft size={24} />
                </button>
                <span className="ml-4 text-xl font-bold text-primary">New Account</span>
            </div>

            <div className="flex-1">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <form onSubmit={handleSignUp} className="space-y-4">
                        <div>
                            <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-1">Full name</label>
                            <Input
                                id="fullName"
                                placeholder="example@example.com"
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="example@example.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="mobile" className="block text-sm font-semibold text-gray-700 mb-1">Mobile Number</label>
                            <Input
                                id="mobile"
                                type="tel"
                                placeholder="example@example.com"
                                value={formData.mobile}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="dob" className="block text-sm font-semibold text-gray-700 mb-1">Date Of Birth</label>
                            <Input
                                id="dob"
                                placeholder="DD / MM / YYYY"
                                value={formData.dob}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="text-xs text-center text-gray-500 mt-4">
                            By continuing, you agree to<br />
                            <Link to="#" className="text-primary font-medium">Terms of Use</Link> and <Link to="#" className="text-primary font-medium">Privacy Policy</Link>.
                        </div>

                        <Button type="submit" className="mt-4">Sign Up</Button>

                        <div className="text-center text-gray-400 text-sm my-4">or sign up with</div>

                        <div className="flex justify-center gap-4">
                            <button type="button" className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl">G</button>
                            <button type="button" className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl">f</button>
                            <button type="button" className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl">FP</button>
                        </div>

                        <div className="text-center mt-6 text-sm text-gray-500">
                            already have an account? <Link to="/login" className="text-primary font-bold">Log in</Link>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default SignUp;
