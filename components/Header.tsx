
import React from 'react';

interface HeaderProps {
    onForceCheck: () => void;
    isChecking: boolean;
}

const RefreshIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M20 20v-5h-5M4 4a12 12 0 0115.8 2.5" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 20a12 12 0 01-15.8-2.5" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ onForceCheck, isChecking }) => {
    return (
        <header className="bg-gray-900 shadow">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">
                    Domain Failover Manager
                </h1>
                <button
                    onClick={onForceCheck}
                    disabled={isChecking}
                    className="flex items-center bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                    <RefreshIcon className={`w-5 h-5 mr-2 ${isChecking ? 'animate-spin' : ''}`} />
                    {isChecking ? 'Checking...' : 'Force Health Check'}
                </button>
            </div>
        </header>
    );
};

export default Header;
