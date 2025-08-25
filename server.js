const express = require('express');
const mysql = require('mysql2/promise');
const { getCpuUsage } = require('./src/collectors/cpu');
const { getMemoryUsage } = require('./src/collectors/memory');
const { getDiskUsage } = require('./src/collectors/disk');

const app = express();
const port = 3000;

// --- MySQL Connection ---
// !!! IMPORTANT: Replace with your actual database credentials !!!
const dbPool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'password', // Replace with your MySQL root password
    database: 'monitoring_db', // Replace with your database name
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// --- Database Table Creation ---
async function setupDatabase() {
    try {
        const connection = await dbPool.getConnection();
        console.log('Connected to MySQL database.');

        await connection.query(`
            CREATE TABLE IF NOT EXISTS cpu_logs (
                id INT AUTO_INCREMENT PRIMARY KEY,
                usage_percent DECIMAL(5, 2) NOT NULL,
                log_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('`cpu_logs` table is ready.');

        await connection.query(`
            CREATE TABLE IF NOT EXISTS memory_logs (
                id INT AUTO_INCREMENT PRIMARY KEY,
                total_mb DECIMAL(10, 2) NOT NULL,
                used_mb DECIMAL(10, 2) NOT NULL,
                usage_percent DECIMAL(5, 2) NOT NULL,
                log_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('`memory_logs` table is ready.');

        await connection.query(`
            CREATE TABLE IF NOT EXISTS disk_logs (
                id INT AUTO_INCREMENT PRIMARY KEY,
                filesystem VARCHAR(255) NOT NULL,
                total_size VARCHAR(50),
                used_space VARCHAR(50),
                available_space VARCHAR(50),
                usage_percent DECIMAL(5, 2),
                log_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log('`disk_logs` table is ready.');

        connection.release();
    } catch (error) {
        console.error('Database setup failed:', error);
        process.exit(1); // Exit if DB setup fails
    }
}


// --- API Endpoints ---
app.use(express.json());

// Endpoint to log all metrics from agent
app.post('/api/log/all', async (req, res) => {
    try {
        const { cpuUsage, memoryUsage, diskUsage } = req.body;

        if (!cpuUsage || !memoryUsage || !diskUsage) {
            return res.status(400).json({ success: false, message: 'Missing metrics data.' });
        }

        const connection = await dbPool.getConnection();

        // Log CPU
        await connection.query('INSERT INTO cpu_logs (usage_percent) VALUES (?)', [cpuUsage]);

        // Log Memory
        await connection.query('INSERT INTO memory_logs (total_mb, used_mb, usage_percent) VALUES (?, ?, ?)',
            [memoryUsage.total_mb, memoryUsage.used_mb, memoryUsage.usage_percent]);

        // Log Disk
        await connection.query('INSERT INTO disk_logs (filesystem, total_size, used_space, available_space, usage_percent) VALUES (?, ?, ?, ?, ?)',
            [diskUsage.filesystem, diskUsage.total_size, diskUsage.used_space, diskUsage.available_space, diskUsage.usage_percent]);

        connection.release();

        res.status(201).json({ success: true, message: 'All metrics logged successfully.' });
    } catch (error) {
        console.error('Failed to log metrics:', error);
        res.status(500).json({ success: false, message: 'Failed to log metrics.' });
    }
});


// --- Server Start ---
app.listen(port, async () => {
    await setupDatabase();
    console.log(`Server is running on http://localhost:${port}`);
});
