import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { Home, MessageSquare, User, Calendar } from 'lucide-react';
import clsx from 'clsx';

const BottomNav = () => {
    const location = useLocation();
    const path = location.pathname;

    const navItems = [
        { icon: Home, label: 'Home', path: '/home' },
        { icon: MessageSquare, label: 'Messages', path: '/messages' }, // Placeholder
        { icon: User, label: 'Profile', path: '/profile' }, // Placeholder
        { icon: Calendar, label: 'Schedule', path: '/schedule' }, // Placeholder
    ];

    // Don't show bottom nav on auth screens or splash
    if (['/', '/login', '/signup', '/set-password'].includes(path)) {
        return null;
    }

    return (
        <div className="fixed bottom-4 left-4 right-4 bg-primary text-white rounded-3xl shadow-lg flex justify-around items-center h-16 z-50">
            {navItems.map((item) => {
                const isActive = path === item.path;
                return (
                    <Link
                        key={item.label}
                        to={item.path}
                        className={clsx(
                            "p-2 rounded-full transition-colors",
                            isActive ? "bg-white/20" : "hover:bg-white/10"
                        )}
                    >
                        <item.icon size={24} strokeWidth={2} />
                    </Link>
                );
            })}
        </div>
    );
};

const Layout = () => {
    return (
        <div className="min-h-screen bg-gray-50 pb-24 relative overflow-hidden">
            {/* Mobile container simulation for desktop view */}
            <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative">
                <Outlet />
                <BottomNav />
            </div>
        </div>
    );
};

export default Layout;
