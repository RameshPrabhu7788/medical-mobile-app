import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Button = ({ children, onClick, variant = 'primary', className, type = 'button', icon: Icon }) => {
    const baseStyles = "w-full py-4 rounded-full font-medium transition-all flex items-center justify-center gap-2 active:scale-95";

    const variants = {
        primary: "bg-primary text-white hover:bg-blue-600 shadow-lg shadow-blue-200",
        secondary: "bg-white text-primary border border-gray-100 shadow-sm hover:bg-gray-50",
        outline: "border-2 border-primary text-primary hover:bg-blue-50",
        ghost: "text-gray-500 hover:text-gray-700",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            type={type}
            onClick={onClick}
            className={clsx(baseStyles, variants[variant], className)}
        >
            {Icon && <Icon size={20} />}
            {children}
        </motion.button>
    );
};

export default Button;
