
import React, { useState } from 'react';
import { AppConfig } from '../types';
import { saveConfig } from '../services/storageService';

interface SettingsProps {
    config: AppConfig;
    onConfigSave: () => void;
}

const Settings: React.FC<SettingsProps> = ({ config, onConfigSave }) => {
    const [googleApiKey, setGoogleApiKey] = useState(config.googleApiKey);
    const [checkInterval, setCheckInterval] = useState(config.checkInterval);
    const [cloudflareEmail, setCloudflareEmail] = useState(config.cloudflareEmail || '');
    const [cloudflareApiKey, setCloudflareApiKey] = useState(config.cloudflareApiKey || '');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        saveConfig({ googleApiKey, checkInterval, cloudflareEmail, cloudflareApiKey });
        onConfigSave();
        setMessage('Settings saved successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="bg-gray-800 shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Settings</h2>
            <form onSubmit={handleSubmit} className="max-w-lg space-y-6">
                <div>
                    <h3 className="text-lg font-medium text-white">Core Settings</h3>
                     <div className="mt-4">
                        <label htmlFor="googleApiKey" className="block text-sm font-medium text-gray-300 mb-2">
                            Google Safe Browsing API Key
                        </label>
                        <input
                            type="password"
                            id="googleApiKey"
                            value={googleApiKey}
                            onChange={(e) => setGoogleApiKey(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                    <div className="mt-4">
                        <label htmlFor="checkInterval" className="block text-sm font-medium text-gray-300 mb-2">
                            Health Check Interval (minutes)
                        </label>
                        <input
                            type="number"
                            id="checkInterval"
                            value={checkInterval}
                            onChange={(e) => setCheckInterval(Number(e.target.value))}
                            className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            min="1"
                        />
                    </div>
                </div>

                <div className="border-t border-gray-700 my-6"></div>

                <div>
                     <h3 className="text-lg font-medium text-white">Cloudflare Integration</h3>
                     <p className="text-sm text-gray-400 mt-1">Add your credentials to import domains directly from your Cloudflare account.</p>
                     <div className="mt-4">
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
                    </div>
                     <div className="mt-4">
                        <label htmlFor="cloudflareApiKey" className="block text-sm font-medium text-gray-300 mb-2">
                            Cloudflare Global API Key
                        </label>
                        <input
                            type="password"
                            id="cloudflareApiKey"
                            value={cloudflareApiKey}
                            onChange={(e) => setCloudflareApiKey(e.target.value)}
                            className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </div>


                <div className="flex items-center gap-4 pt-4">
                     <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                    >
                        Save Settings
                    </button>
                    {message && <p className="text-green-400 text-sm">{message}</p>}
                </div>
            </form>
        </div>
    );
};

export default Settings;
