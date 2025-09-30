
import { Domain, DomainStatus } from '../types';
import { addLog, getDomains, saveDomains } from './storageService';

interface HealthCheckResult {
    updatedDomain: Domain;
    logMessage: string;
}

// Helper to update a single domain in storage
const updateDomainInStorage = (updatedDomain: Domain) => {
    const domains = getDomains();
    const index = domains.findIndex(d => d.id === updatedDomain.id);
    if (index !== -1) {
        domains[index] = updatedDomain;
        saveDomains(domains);
    }
};

export const checkDomainStatus = async (domain: Domain, googleApiKey: string): Promise<HealthCheckResult> => {
    let status: DomainStatus = DomainStatus.UNKNOWN;
    let logMessage = '';

    // 1. Check Google Safe Browsing API
    try {
        const safeBrowsingUrl = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${googleApiKey}`;
        const response = await fetch(safeBrowsingUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                client: {
                    clientId: 'domain-failover-manager',
                    clientVersion: '1.0.0',
                },
                threatInfo: {
                    threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
                    platformTypes: ['ANY_PLATFORM'],
                    threatEntryTypes: ['URL'],
                    threatEntries: [{ url: domain.url }],
                },
            }),
        });
        
        if (response.status === 400) {
            status = DomainStatus.FLAGGED;
            logMessage = 'Google API Key is invalid or malformed.';
        } else if (!response.ok) {
            throw new Error(`Safe Browsing API error: ${response.statusText}`);
        } else {
             const data = await response.json();
             if (data.matches && data.matches.length > 0) {
                status = DomainStatus.FLAGGED;
                logMessage = `Flagged by Google Safe Browsing for: ${data.matches[0].threatType}`;
            }
        }
    } catch (error) {
        console.error('Safe Browsing check failed:', error);
        logMessage = 'Google Safe Browsing check failed. API key might be invalid or restricted.';
        // Don't mark as down, just log the error. The ping check will determine availability.
    }

    // 2. Check availability (ping) if not already flagged
    if (status !== DomainStatus.FLAGGED) {
        try {
            // Using 'no-cors' mode to check for network-level reachability without running into CORS issues.
            // A successful response (even opaque) means the server is reachable.
            await fetch(domain.url, { method: 'HEAD', mode: 'no-cors' });
            status = DomainStatus.HEALTHY;
            logMessage = 'Domain is online and not flagged.';
        } catch (error) {
            status = DomainStatus.DOWN;
            logMessage = 'Domain is unreachable (ping failed).';
        }
    }

    const updatedDomain: Domain = {
        ...domain,
        status,
        lastChecked: new Date().toISOString(),
    };

    updateDomainInStorage(updatedDomain);
    addLog(domain.url, logMessage, status);

    return { updatedDomain, logMessage };
};
