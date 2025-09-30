
import React, { useState } from 'react';
import { AppConfig } from '../types';

interface SetupWizardProps {
    onSave: (config: AppConfig) => void;
}

const SetupWizard: React.FC<SetupWizardProps> = ({ onSave }) => {
    const [googleApiKey, setGoogleApiKey] = useState('');
    const [checkInterval, setCheckInterval] = useState(15);
    const [cloudflareEmail, setCloudflareEmail] = useState('');
    const [cloudflareApiKey, setCloudflareApiKey] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!googleApiKey.trim()) {
            setError('Google Safe Browsing API Key is required.');
            return;
        }
        if (checkInterval < 1) {
            setError('Health check interval must be at least 1 minute.');
            return;
        }
        setError('');
        onSave({ googleApiKey, checkInterval, cloudflareEmail, cloudflareApiKey });
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-gray-800 rounded-lg shadow-xl p-8">
                <h1 className="text-3xl font-bold text-white mb-2">Welcome!</h1>
                <p className="text-gray-400 mb-6">Let's set up your Domain Failover Manager.</p>

                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label htmlFor="googleApiKey" className="block text-sm font-medium text-gray-300 mb-2">
                            Google Safe Browsing API Key <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="password"
                            id="googleApiKey"
                            value={googleApiKey}
                            onChange={(e) => setGoogleApiKey(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            placeholder="Enter your API key"
                            required
                        />
                         <p className="text-xs text-gray-500 mt-2">Required to check if domains are flagged as unsafe.</p>
                    </div>

                    <div className="mb-6">
                        <label htmlFor="checkInterval" className="block text-sm font-medium text-gray-300 mb-2">
                            Health Check Interval (minutes) <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="number"
                            id="checkInterval"
                            value={checkInterval}
                            onChange={(e) => setCheckInterval(Number(e.target.value))}
                            className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            min="1"
                            required
                        />
                        <p className="text-xs text-gray-500 mt-2">How often to automatically check the health of all domains.</p>
                    </div>
                    
                    <div className="border-t border-gray-700 my-6"></div>
                    
                    <h2 className="text-xl font-semibold text-white mb-4">Optional Integrations</h2>

                    <div className="mb-6">
                        <label htmlFor="cloudflareEmail" className="block text-sm font-medium text-gray-300 mb-2">
                            Cloudflare Email
                        </label>
                        <input
                            type="email"
                            id="cloudflareEmail"
                            value={cloudflareEmail}
                            onChange={(e) => setCloudflareEmail(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            placeholder="user@example.com"
                        />
                         <p className="text-xs text-gray-500 mt-2">Your Cloudflare account email. Used to import domains.</p>
                    </div>
                    
                     <div className="mb-6">
                        <label htmlFor="cloudflareApiKey" className="block text-sm font-medium text-gray-300 mb-2">
                           Cloudflare Global API Key
                        </label>
                        <input
                            type="password"
                            id="cloudflareApiKey"
                            value={cloudflareApiKey}
                            onChange={(e) => setCloudflareApiKey(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            placeholder="Enter your Global API Key"
                        />
                         <p className="text-xs text-gray-500 mt-2">Found in 'My Profile' > 'API Tokens'.</p>
                    </div>

                    {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                    >
                        Save Configuration & Start
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SetupWizard;
