const dotenv = require('dotenv');

dotenv.config();

const config = {
    env: process.env.NODE_ENV || 'development',
    cpuCommand: {
        linux: 'top -bn1 | grep "Cpu(s)" | sed "s/.*, *\([0-9.]*\)%* id.*/\1/" | awk "{print 100 - $1}"',
        darwin: 'ps -cax -o %cpu | awk \'{s+=$1} END {print s}\'',
        win32: 'wmic cpu get loadpercentage',
    },
    memoryCommand: {
        linux: 'free | grep Mem | awk \'{print $3/$2 * 100.0}\'',
        darwin: 'vm_stat | grep "Pages active" | awk \'{print $3}\'',
        win32: 'wmic OS get FreePhysicalMemory /Value',
    },
    diskCommand: {
        linux: 'df -h | awk \'/\\/$/ {print $5}\'',
        darwin: 'df -h | awk \'/\\/$/ {print $5}\'',
        win32: 'wmic logicaldisk get size,freespace,caption',
    },
};

module.exports = config;