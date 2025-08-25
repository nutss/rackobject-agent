const os = require('os');

// Helper to get CPU info
const getCpuInfo = () => {
    const cpus = os.cpus();
    let totalIdle = 0;
    let totalTick = 0;
    cpus.forEach(cpu => {
        for (const type in cpu.times) {
            totalTick += cpu.times[type];
        }
        totalIdle += cpu.times.idle;
    });
    return { idle: totalIdle, total: totalTick };
};

// Get CPU usage over a 1-second interval
function getCpuUsage() {
    return new Promise((resolve) => {
        const start = getCpuInfo();
        setTimeout(() => {
            const end = getCpuInfo();
            const idleDifference = end.idle - start.idle;
            const totalDifference = end.total - start.total;
            const usagePercentage = 100 - (100 * idleDifference / totalDifference);
            resolve(usagePercentage.toFixed(2));
        }, 1000);
    });
}

module.exports = { getCpuUsage };