
import React, { useState } from 'react';
import { AppConfig, Domain, LogEntry } from '../types';
import Header from './Header';
import StatsCards from './StatsCards';
import DomainTable from './DomainTable';
import Logs from './Logs';
import Settings from './Settings';
import RedirectGenerator from './RedirectGenerator';

interface DashboardProps {
    config: AppConfig;
    domains: Domain[];
    logs: LogEntry[];
    onDataReload: () => void;
    onForceCheck: () => void;
    isChecking: boolean;
}

type Tab = 'dashboard' | 'logs' | 'generator' | 'settings';

const Dashboard: React.FC<DashboardProps> = ({ config, domains, logs, onDataReload, onForceCheck, isChecking }) => {
    const [activeTab, setActiveTab] = useState<Tab>('dashboard');

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <>
                        <StatsCards domains={domains} />
                        <DomainTable domains={domains} onDomainsUpdate={onDataReload} config={config} />
                    </>
                );
            case 'logs':
                return <Logs logs={logs} />;
            case 'generator':
                return <RedirectGenerator domains={domains} />;
            case 'settings':
                return <Settings config={config} onConfigSave={onDataReload} />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-950">
            <Header onForceCheck={onForceCheck} isChecking={isChecking} />
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="mb-6 border-b border-gray-700">
                        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                            <button
                                onClick={() => setActiveTab('dashboard')}
                                className={`${
                                    activeTab === 'dashboard'
                                        ? 'border-blue-500 text-blue-400'
                                        : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                            >
                                Dashboard
                            </button>
                            <button
                                onClick={() => setActiveTab('logs')}
                                className={`${
                                    activeTab === 'logs'
                                        ? 'border-blue-500 text-blue-400'
                                        : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                            >
                                Logs
                            </button>
                            <button
                                onClick={() => setActiveTab('generator')}
                                className={`${
                                    activeTab === 'generator'
                                        ? 'border-blue-500 text-blue-400'
                                        : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                            >
                                Redirect Script Generator
                            </button>
                            <button
                                onClick={() => setActiveTab('settings')}
                                className={`${
                                    activeTab === 'settings'
                                        ? 'border-blue-500 text-blue-400'
                                        : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                            >
                                Settings
                            </button>
                        </nav>
                    </div>
                    
                    {renderContent()}

                </div>
            </main>
        </div>
    );
};

export default Dashboard;
