import React from 'react';
import { ChevronLeft, Edit2, Settings, Bell, Shield, CircleHelp, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const ProfileMenuItem = ({ icon: Icon, label, onClick, isDestructive = false }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center justify-between p-4 rounded-2xl mb-3 transition-colors ${isDestructive ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-primary'}`}
    >
        <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isDestructive ? 'bg-red-100' : 'bg-white'}`}>
                <Icon size={20} />
            </div>
            <span className="font-semibold">{label}</span>
        </div>
        <ChevronLeft size={20} className="rotate-180 opacity-50" />
    </button>
);

const Profile = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white p-6 pb-24">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
                        <ChevronLeft size={24} />
                    </button>
                    <span className="ml-4 text-xl font-bold text-gray-800">Profile</span>
                </div>
                <button className="p-2 text-primary">
                    <Edit2 size={20} />
                </button>
            </div>

            {/* Profile Card */}
            <div className="flex flex-col items-center mb-8">
                <div className="w-28 h-28 rounded-full bg-gray-200 overflow-hidden mb-4 border-4 border-blue-50 shadow-lg relative">
                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2080&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
                <p className="text-gray-500 text-sm">john.doe@example.com</p>
            </div>

            {/* Stats/Info Row (Optional) */}
            <div className="flex justify-around mb-8 px-4">
                <div className="text-center">
                    <span className="block text-xl font-bold text-primary">180cm</span>
                    <span className="text-xs text-gray-400">Height</span>
                </div>
                <div className="text-center">
                    <span className="block text-xl font-bold text-primary">65kg</span>
                    <span className="text-xs text-gray-400">Weight</span>
                </div>
                <div className="text-center">
                    <span className="block text-xl font-bold text-primary">22yo</span>
                    <span className="text-xs text-gray-400">Age</span>
                </div>
            </div>

            {/* Menu Options */}
            <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">General</h3>
                <ProfileMenuItem icon={User} label="Personal Details" />
                <ProfileMenuItem icon={Settings} label="Settings" />
                <ProfileMenuItem icon={Bell} label="Notifications" />
                <ProfileMenuItem icon={Shield} label="Security" />
                <ProfileMenuItem icon={CircleHelp} label="Help & Support" />

                <div className="mt-4">
                    <ProfileMenuItem icon={LogOut} label="Log Out" isDestructive onClick={() => navigate('/login')} />
                </div>
            </div>
        </div>
    );
};

export default Profile;
