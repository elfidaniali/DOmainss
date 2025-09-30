
import { AppConfig, Domain, LogEntry, DomainStatus } from '../types';
import { LOCALSTORAGE_KEYS } from '../constants';

// Config Management
export const getConfig = (): AppConfig | null => {
    const configStr = localStorage.getItem(LOCALSTORAGE_KEYS.CONFIG);
    return configStr ? JSON.parse(configStr) : null;
};

export const saveConfig = (config: AppConfig) => {
    localStorage.setItem(LOCALSTORAGE_KEYS.CONFIG, JSON.stringify(config));
};

// Domain Management
export const getDomains = (): Domain[] => {
    const domainsStr = localStorage.getItem(LOCALSTORAGE_KEYS.DOMAINS);
    return domainsStr ? JSON.parse(domainsStr) : [];
};

export const saveDomains = (domains: Domain[]) => {
    localStorage.setItem(LOCALSTORAGE_KEYS.DOMAINS, JSON.stringify(domains));
};

export const addDomain = (url: string): Domain => {
    const domains = getDomains();
    const newDomain: Domain = {
        id: crypto.randomUUID(),
        url,
        status: DomainStatus.UNKNOWN,
        lastChecked: new Date().toISOString(),
    };
    const updatedDomains = [...domains, newDomain];
    saveDomains(updatedDomains);
    return newDomain;
};

export const deleteDomain = (id: string) => {
    const domains = getDomains();
    const updatedDomains = domains.filter(d => d.id !== id);
    saveDomains(updatedDomains);
};

// Log Management
export const getLogs = (): LogEntry[] => {
    const logsStr = localStorage.getItem(LOCALSTORAGE_KEYS.LOGS);
    return logsStr ? JSON.parse(logsStr) : [];
};

export const addLog = (domainUrl: string, message: string, status: DomainStatus) => {
    const logs = getLogs();
    const newLog: LogEntry = {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        domainUrl,
        message,
        status,
    };
    // Keep logs to a reasonable size, e.g., 200 entries
    const updatedLogs = [newLog, ...logs].slice(0, 200);
    localStorage.setItem(LOCALSTORAGE_KEYS.LOGS, JSON.stringify(updatedLogs));
};
