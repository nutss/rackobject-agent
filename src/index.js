import { getCpuUsage } from './collectors/cpu';
import { getDiskUsage } from './collectors/disk';
import { getMemoryUsage } from './collectors/memory';
import { config } from './config';

const collectMetrics = async () => {
    try {
        const cpuUsage = await getCpuUsage();
        const diskUsage = await getDiskUsage();
        const memoryUsage = await getMemoryUsage();

        console.log('CPU Usage:', cpuUsage);
        console.log('Disk Usage:', diskUsage);
        console.log('Memory Usage:', memoryUsage);
    } catch (error) {
        console.error('Error collecting metrics:', error);
    }
};

const startMonitoring = () => {
    console.log('Starting monitoring agent...');
    collectMetrics();
    // Additional logic for scheduling can be added here
};

startMonitoring();