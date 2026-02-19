import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import clsx from 'clsx';

const Input = ({ type = 'text', placeholder, value, onChange, icon: Icon, className, ...props }) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';

    return (
        <div className={clsx("relative w-full", className)}>
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                {/* Icon slot if needed in future */}
            </div>
            <input
                type={isPassword && showPassword ? 'text' : type}
                className={clsx(
                    "w-full bg-blue-50/50 text-gray-700 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-400 font-medium",
                    Icon && "pl-12"
                )}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                {...props}
            />
            {isPassword && (
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
            )}
        </div>
    );
};

export default Input;
