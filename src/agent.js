const fs = require('fs');
const path = require('path');
const axios = require('axios');
const { getCpuUsage } = require('./collectors/cpu');
const { getMemoryUsage } = require('./collectors/memory');
const { getDiskUsage } = require('./collectors/disk');

// --- Configuration Loading ---
let SERVER_URL;

// When packaged, the config file should be next to the executable.
// process.pkg is a special variable that is true when running in a pkg bundle.
const configPath = process.pkg
    ? path.join(path.dirname(process.execPath), 'config.json')
    : path.join(__dirname, '..', 'config.json'); // For development, look in project root

try {
    if (fs.existsSync(configPath)) {
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        SERVER_URL = config.serverUrl;
        console.log(`Server URL loaded from config: ${SERVER_URL}`);
    } else {
        throw new Error(`config.json not found at ${configPath}`);
    }
} catch (error) {
    console.error('Failed to load or parse configuration.');
    console.error(error.message);
    console.error('Please create a valid "config.json" file in the same directory as the agent executable.');
    process.exit(1); // Exit if config is missing or invalid
}

async function collectAndPushMetrics() {
    console.log('Collecting metrics...');
    try {
        const [cpuUsage, memoryUsage, diskUsage] = await Promise.all([
            getCpuUsage(),
            getMemoryUsage(),
            getDiskUsage()
        ]);

        const payload = {
            cpuUsage,
            memoryUsage,
            diskUsage
        };

        console.log('Pushing metrics to server:', payload);
        await axios.post(SERVER_URL, payload);
        console.log('Metrics pushed successfully.');

    } catch (error) {
        // More detailed error logging
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            console.error('Error pushing metrics:', error.response.data);
        } else if (error.request) {
            // The request was made but no response was received
            console.error('Error pushing metrics: No response from server.', error.request);
        } else {
            // Something happened in setting up the request that triggered an Error
            console.error('Error', error.message);
        }
    }
}

// Run the agent every 30 seconds
console.log('Monitoring agent started. Pushing data to server every 30 seconds.');
setInterval(collectAndPushMetrics, 30000); // 30 seconds

// Initial collection
collectAndPushMetrics();