
import React, { useMemo } from 'react';
import { Domain, DomainStatus } from '../types';

interface StatsCardsProps {
    domains: Domain[];
}

const StatsCards: React.FC<StatsCardsProps> = ({ domains }) => {
    const stats = useMemo(() => {
        return domains.reduce(
            (acc, domain) => {
                acc.total++;
                switch (domain.status) {
                    case DomainStatus.HEALTHY:
                        acc.healthy++;
                        break;
                    case DomainStatus.DOWN:
                        acc.down++;
                        break;
                    case DomainStatus.FLAGGED:
                        acc.flagged++;
                        break;
                    case DomainStatus.UNKNOWN:
                        acc.unknown++;
                        break;
                }
                return acc;
            },
            { total: 0, healthy: 0, down: 0, flagged: 0, unknown: 0 }
        );
    }, [domains]);

    return (
        <div className="mb-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="bg-gray-800 overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-400 truncate">Total Domains</dt>
                                    <dd className="text-3xl font-semibold text-white">{stats.total}</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-800 overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-400 truncate">Healthy</dt>
                                    <dd className="text-3xl font-semibold text-green-400">{stats.healthy}</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-800 overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-400 truncate">Down</dt>
                                    <dd className="text-3xl font-semibold text-yellow-400">{stats.down}</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-800 overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-400 truncate">Flagged</dt>
                                    <dd className="text-3xl font-semibold text-red-400">{stats.flagged}</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsCards;
