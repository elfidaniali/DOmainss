
import React, { useMemo, useState } from 'react';
import { Domain, DomainStatus } from '../types';

interface RedirectGeneratorProps {
    domains: Domain[];
}

const RedirectGenerator: React.FC<RedirectGeneratorProps> = ({ domains }) => {
    const [copied, setCopied] = useState(false);

    const healthyDomains = useMemo(() => {
        return domains
            .filter(d => d.status === DomainStatus.HEALTHY)
            .map(d => d.url);
    }, [domains]);

    const redirectScript = useMemo(() => {
        const domainsJson = JSON.stringify(healthyDomains, null, 2);
        return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Redirecting...</title>
    <meta name="robots" content="noindex, nofollow">
    <style>
        body { font-family: sans-serif; background-color: #111; color: #eee; text-align: center; padding-top: 50px; }
        .loader { border: 4px solid #f3f3f3; border-radius: 50%; border-top: 4px solid #3498db; width: 40px; height: 40px; animation: spin 2s linear infinite; margin: 20px auto; }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    </style>
</head>
<body>
    <h1>Please wait</h1>
    <p>We are securely redirecting you to our offer.</p>
    <div class="loader"></div>

    <script>
        (function() {
            // --- Configuration: Do not edit below this line ---
            var domains = ${domainsJson};

            function isBot() {
                var botPattern = "(googlebot\/|Googlebot-Mobile|Googlebot-Image|Google favicon|Mediapartners-Google|bingbot|slurp|java|wget|curl|Commons-HttpClient|Python-urllib|libwww|httpunit|nutch|phpcrawl|msnbot|jyxobot|FAST-WebCrawler|FAST Enterprise Crawler|biglotron|teoma|convera|seekbot|gigablast|exabot|ngbot|ia_archiver|GingerCrawler|webmon |httrack|webcrawler|grub.org|UsineNouvelleCrawler|antibot|netresearchserver|speedy|fluffy|bibnum.bnf|findlink|msrbot|panscient|yacybot|AISearchBot|IOI|ips-agent|tagoobot|MJ12bot|dotbot|woriobot|yanga|buzzbot|mlbot|yandexbot|purebot|Linguee Bot|Voyager|CyberPatrol|voilabot|baiduspider|citeseerxbot|spbot|twengabot|postrank|turnitinbot|scribdbot|page2rss|sitebot|linkdex|Adidxbot|blekkobot|ezooms|dotbot|Mail.RU_Bot|discobot|heritrix|findthatfile|europarchive.org|NerdByNature.Bot|sistrix crawler|AhrefsBot|Aboundex|domaincrawler|wbsearchbot|summify|ccbot|wotbox|SEMrushBot|SemrushBot|GrapeshotCrawler|cerber|sosospider|exabot|searchmetricsbot|CMBat|UbiCrawler|DOC|DTBot|Linguee|Linren|tl-robot|bot|spider|crawler)";
                var re = new RegExp(botPattern, 'i');
                return re.test(navigator.userAgent);
            }

            function redirect() {
                if (isBot()) {
                    console.log("Bot detected. No redirect.");
                    return;
                }

                if (domains && domains.length > 0) {
                    // Simple rotation: pick a random domain from the healthy list
                    var randomIndex = Math.floor(Math.random() * domains.length);
                    var url = domains[randomIndex];
                    
                    // Append query parameters from the current URL to the destination URL
                    if (window.location.search) {
                       url += window.location.search;
                    }

                    window.location.replace(url);
                } else {
                    console.log("No healthy domains available for redirect.");
                    document.body.innerHTML = '<h1>Service Temporarily Unavailable</h1><p>We are currently performing maintenance. Please try again later.</p>';
                }
            }

            // Redirect as soon as possible
            redirect();
        })();
    </script>
</body>
</html>
`;
    }, [healthyDomains]);

    const handleCopy = () => {
        navigator.clipboard.writeText(redirectScript);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-gray-800 shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-white mb-2">Redirect Script Generator</h2>
            <p className="text-gray-400 mb-6">
                Copy this code and save it as <code className="bg-gray-700 text-sm p-1 rounded">index.html</code> on your server. It will automatically redirect visitors to a random healthy domain. The list of healthy domains is updated every time you generate the script.
            </p>
            
            <div className="relative">
                <button
                    onClick={handleCopy}
                    className="absolute top-2 right-2 bg-gray-600 hover:bg-gray-500 text-white font-bold py-1 px-3 rounded-md text-sm transition"
                >
                    {copied ? 'Copied!' : 'Copy Code'}
                </button>
                <pre className="bg-gray-900 text-white p-4 rounded-md overflow-x-auto text-sm">
                    <code>
                        {redirectScript}
                    </code>
                </pre>
            </div>
        </div>
    );
};

export default RedirectGenerator;
