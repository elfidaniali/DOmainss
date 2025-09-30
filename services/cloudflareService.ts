interface CloudflareZone {
    id: string;
    name: string;
    status: string;
}

interface CloudflareResponse {
    result: CloudflareZone[];
    success: boolean;
    errors: { code: number; message: string }[];
}

export const fetchDomainsFromCloudflare = async (email: string, apiKey: string): Promise<string[]> => {
    // The URL now points to our local PHP proxy script to avoid CORS issues and leaking API keys.
    const url = '/api/cloudflare-proxy.php';

    try {
        const response = await fetch(url, {
            method: 'POST', // Use POST to send credentials securely in the body
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, apiKey }),
        });

        const data: CloudflareResponse = await response.json();

        if (!response.ok || !data.success) {
            const errorMessage = data.errors?.[0]?.message || 'Unknown Cloudflare API error.';
            throw new Error(`Cloudflare API Error: ${errorMessage}`);
        }

        if (!data.result) {
            return [];
        }

        return data.result.map(zone => zone.name);

    } catch (error) {
        console.error('Failed to fetch from Cloudflare proxy:', error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('A network error occurred while contacting the server proxy for Cloudflare.');
    }
};
