
import React from 'react';
import { LogEntry, DomainStatus } from '../types';

interface LogsProps {
    logs: LogEntry[];
}

const StatusIndicator: React.FC<{ status: DomainStatus }> = ({ status }) => {
    const baseClasses = "px-2 py-0.5 text-xs font-semibold rounded-full";
    switch (status) {
        case DomainStatus.HEALTHY:
            return <span className={`${baseClasses} bg-green-900 text-green-300`}>Success</span>;
        case DomainStatus.DOWN:
            return <span className={`${baseClasses} bg-yellow-900 text-yellow-300`}>Warning</span>;
        case DomainStatus.FLAGGED:
            return <span className={`${baseClasses} bg-red-900 text-red-300`}>Error</span>;
        default:
            return <span className={`${baseClasses} bg-gray-700 text-gray-300`}>Info</span>;
    }
};

const Logs: React.FC<LogsProps> = ({ logs }) => {
    return (
        <div className="bg-gray-800 shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Health Check Logs</h2>
            <div className="overflow-y-auto h-96 pr-2">
                <ul className="divide-y divide-gray-700">
                    {logs.length === 0 ? (
                         <li className="text-center py-8 text-gray-400">No logs yet. Health checks will appear here.</li>
                    ) : (
                        logs.map(log => (
                        <li key={log.id} className="py-4">
                            <div className="flex space-x-3">
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-medium text-white">{log.domainUrl}</h3>
                                        <p className="text-sm text-gray-500">{new Date(log.timestamp).toLocaleString()}</p>
                                    </div>
                                    <p className="text-sm text-gray-400">{log.message}</p>
                                    <StatusIndicator status={log.status} />
                                </div>
                            </div>
                        </li>
                    )))}
                </ul>
            </div>
        </div>
    );
};

export default Logs;
