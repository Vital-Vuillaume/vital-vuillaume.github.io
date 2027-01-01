/*
const ipServer = "192.168.1.83:443";
const apiMode = "direct";
*/

const ipServer = "178.38.128.23:443";
const apiMode = "proxy";


const proxyApiUrl = "https://rmbi.ch/vital/api/proxy.php";

const port = ipServer.split(":")[1];

const ipAddress = ipServer.split(":")[0];

function getApiUrl(route = "/") {
    const apiRoute = route === "/vital/api" || route.startsWith("/vital/api/")
        ? route.slice("/vital/api".length)
        : `/${route.replace(/^\/+/, "")}`;

    if (apiMode === "proxy") {
        return `${proxyApiUrl}${apiRoute}`;
    }
    if (typeof window !== 'undefined' && window.location?.origin) {
        return `${window.location.origin}/vital/api${apiRoute}`;
    }
    return `https://${ipServer}/vital/api${apiRoute}`;
}

const config = {
    ipServer: ipServer,
    port: port,
    ipAddress: ipAddress,
    apiMode: apiMode,
    proxyApiUrl: proxyApiUrl,
    getApiUrl: getApiUrl
};

if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    module.exports = config;
} else {
    window.config = config;
}
