
import React, { useState, useEffect, useCallback } from 'react';
import { AppConfig, Domain, DomainStatus, LogEntry } from './types';
import { getDomains, getConfig, getLogs, saveConfig } from './services/storageService';
import { checkDomainStatus } from './services/healthCheckService';
import SetupWizard from './components/SetupWizard';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
    const [config, setConfig] = useState<AppConfig | null>(getConfig());
    const [domains, setDomains] = useState<Domain[]>([]);
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [checkingDomains, setCheckingDomains] = useState<boolean>(false);

    const loadData = useCallback(() => {
        setDomains(getDomains());
        setLogs(getLogs());
    }, []);

    useEffect(() => {
        loadData();
        setIsLoading(false);
    }, [loadData]);

    const handleConfigSave = (newConfig: AppConfig) => {
        saveConfig(newConfig);
        setConfig(newConfig);
        loadData();
    };

    const runHealthChecks = useCallback(async () => {
        if (!config || checkingDomains) return;
        
        setCheckingDomains(true);
        const currentDomains = getDomains();
        const updatedDomains: Domain[] = [];

        for (const domain of currentDomains) {
            const result = await checkDomainStatus(domain, config.googleApiKey);
            updatedDomains.push(result.updatedDomain);
        }
        
        setDomains(updatedDomains);
        setLogs(getLogs());
        setCheckingDomains(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [config, checkingDomains]);


    useEffect(() => {
        if (config?.checkInterval) {
            const intervalId = setInterval(runHealthChecks, config.checkInterval * 60 * 1000);
            return () => clearInterval(intervalId);
        }
    }, [config, runHealthChecks]);

    if (isLoading) {
        return <div className="flex items-center justify-center h-screen bg-gray-900 text-white">Loading...</div>;
    }

    if (!config) {
        return <SetupWizard onSave={handleConfigSave} />;
    }
    
    return (
      <Dashboard
        config={config}
        domains={domains}
        logs={logs}
        onDataReload={loadData}
        onForceCheck={runHealthChecks}
        isChecking={checkingDomains}
      />
    );
};

export default App;
