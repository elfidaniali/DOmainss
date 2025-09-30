
import React, { useState } from 'react';
import { Domain, DomainStatus, AppConfig } from '../types';
import { addDomain, deleteDomain } from '../services/storageService';
import { fetchDomainsFromCloudflare } from '../services/cloudflareService';

interface DomainTableProps {
    domains: Domain[];
    onDomainsUpdate: () => void;
    config: AppConfig;
}

const StatusIndicator: React.FC<{ status: DomainStatus }> = ({ status }) => {
    const baseClasses = "px-3 py-1 text-xs font-medium rounded-full inline-block";
    switch (status) {
        case DomainStatus.HEALTHY:
            return <span className={`${baseClasses} bg-green-900 text-green-300`}>Healthy</span>;
        case DomainStatus.DOWN:
            return <span className={`${baseClasses} bg-yellow-900 text-yellow-300`}>Down</span>;
        case DomainStatus.FLAGGED:
            return <span className={`${baseClasses} bg-red-900 text-red-300`}>Flagged</span>;
        default:
            return <span className={`${baseClasses} bg-gray-700 text-gray-300`}>Unknown</span>;
    }
};

const DomainTable: React.FC<DomainTableProps> = ({ domains, onDomainsUpdate, config }) => {
    const [newDomainUrl, setNewDomainUrl] = useState('');
    const [error, setError] = useState('');
    const [isImporting, setIsImporting] = useState(false);
    const [importMessage, setImportMessage] = useState('');
    
    const handleAddDomain = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newDomainUrl.trim()) {
            setError("Domain URL cannot be empty.");
            return;
        }
        try {
            const url = new URL(newDomainUrl);
            addDomain(url.origin); // Store only origin
            setNewDomainUrl('');
            setError('');
            onDomainsUpdate();
        } catch (err) {
            setError("Invalid URL format. Please include http:// or https://");
        }
    };
    
    const handleDeleteDomain = (id: string) => {
        if (window.confirm("Are you sure you want to delete this domain?")) {
            deleteDomain(id);
            onDomainsUpdate();
        }
    };

    const handleImportFromCloudflare = async () => {
        if (!config.cloudflareEmail || !config.cloudflareApiKey) {
            setImportMessage('Cloudflare API credentials are not set in Settings.');
            setTimeout(() => setImportMessage(''), 5000);
            return;
        }

        setIsImporting(true);
        setImportMessage('');

        try {
            const cloudflareDomains = await fetchDomainsFromCloudflare(config.cloudflareEmail, config.cloudflareApiKey);
            const currentDomainHostnames = new Set(domains.map(d => {
                try {
                    return new URL(d.url).hostname;
                } catch {
                    return d.url;
                }
            }));
            
            let importedCount = 0;
            for (const cfDomain of cloudflareDomains) {
                if (!currentDomainHostnames.has(cfDomain)) {
                    addDomain(`https://${cfDomain}`);
                    importedCount++;
                }
            }
            
            if (importedCount > 0) {
                setImportMessage(`Successfully imported ${importedCount} new domain(s).`);
                onDomainsUpdate();
            } else {
                setImportMessage('No new domains to import from Cloudflare.');
            }

        } catch (error) {
            console.error("Cloudflare import failed:", error);
            setImportMessage(error instanceof Error ? error.message : 'Failed to import domains from Cloudflare.');
        } finally {
            setIsImporting(false);
            setTimeout(() => setImportMessage(''), 5000);
        }
    };
    
    return (
        <div className="bg-gray-800 shadow rounded-lg p-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
                <h2 className="text-xl font-semibold text-white">Manage Domains</h2>
                 <button
                    onClick={handleImportFromCloudflare}
                    disabled={isImporting || !config.cloudflareEmail || !config.cloudflareApiKey}
                    title={!config.cloudflareEmail || !config.cloudflareApiKey ? 'Please set Cloudflare credentials in Settings' : 'Import domains from Cloudflare'}
                    className="mt-2 sm:mt-0 flex items-center bg-gray-600 hover:bg-gray-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 13H5.5zM14.5 11H13a.5.5 0 010-1h1.5a.5.5 0 010 1zM4.5 11H3a.5.5 0 010-1h1.5a.5.5 0 010 1z"></path></svg>
                    {isImporting ? 'Importing...' : 'Import from Cloudflare'}
                </button>
            </div>
             {importMessage && <p className="text-sm text-yellow-300 mb-4">{importMessage}</p>}
            <form onSubmit={handleAddDomain} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                <div className="w-full sm:flex-grow">
                    <input
                        type="text"
                        value={newDomainUrl}
                        onChange={(e) => setNewDomainUrl(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>
                <button
                    type="submit"
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
                >
                    Add Domain
                </button>
            </form>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-700">
                    <thead className="bg-gray-900">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Domain</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Last Checked</th>
                            <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody className="bg-gray-800 divide-y divide-gray-700">
                        {domains.length === 0 ? (
                            <tr><td colSpan={4} className="text-center py-8 text-gray-400">No domains added yet.</td></tr>
                        ) : (
                            domains.map((domain) => (
                                <tr key={domain.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{domain.url}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300"><StatusIndicator status={domain.status} /></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{new Date(domain.lastChecked).toLocaleString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => handleDeleteDomain(domain.id)} className="text-red-400 hover:text-red-300">Delete</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DomainTable;
