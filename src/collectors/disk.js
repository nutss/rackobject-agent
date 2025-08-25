const { exec } = require('child_process');

function parseDfOutput(output) {
    const lines = output.trim().split('\n');
    const header = lines.shift().trim().split(/\s+/);
    const dataLine = lines.find(line => line.startsWith('/dev/'));
    if (!dataLine) return null;

    const values = dataLine.trim().split(/\s+/);
    return {
        filesystem: values[0],
        total_size: values[1],
        used_space: values[2],
        available_space: values[3],
        usage_percent: parseFloat(values[4])
    };
}

function getDiskUsage() {
    return new Promise((resolve, reject) => {
        const command = 'df -h'; // for macOS and Linux

        exec(command, (error, stdout, stderr) => {
            if (error) {
                return reject(`Error retrieving disk usage: ${error.message}`);
            }
            if (stderr) {
                return reject(`Error: ${stderr}`);
            }
            const parsed = parseDfOutput(stdout);
            if (!parsed) {
                return reject('Could not parse disk usage output.');
            }
            resolve(parsed);
        });
    });
}

module.exports = { getDiskUsage };