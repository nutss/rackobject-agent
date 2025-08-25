const os = require('os');

function getMemoryUsage() {
    return new Promise((resolve) => {
        const totalMem = os.totalmem();
        const freeMem = os.freemem();
        const usedMem = totalMem - freeMem;
        const usagePercent = (usedMem / totalMem) * 100;
        
        resolve({
            total_mb: (totalMem / 1024 / 1024).toFixed(2),
            used_mb: (usedMem / 1024 / 1024).toFixed(2),
            usage_percent: usagePercent.toFixed(2)
        });
    });
}

module.exports = { getMemoryUsage };