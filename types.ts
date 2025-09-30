
export enum DomainStatus {
    HEALTHY = 'HEALTHY',
    DOWN = 'DOWN',
    FLAGGED = 'FLAGGED',
    UNKNOWN = 'UNKNOWN',
}

export interface Domain {
    id: string;
    url: string;
    status: DomainStatus;
    lastChecked: string;
    notes?: string;
}

export interface AppConfig {
    googleApiKey: string;
    checkInterval: number; // in minutes
    cloudflareEmail?: string;
    cloudflareApiKey?: string;
}

export interface LogEntry {
    id: string;
    timestamp: string;
    domainUrl: string;
    message: string;
    status: DomainStatus;
}
