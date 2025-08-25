# Monitoring Agent

This project is a cross-platform monitoring agent that retrieves CPU, RAM, and disk usage statistics from a server. It is designed to work on various operating systems, including Linux, macOS, Windows, and Unix.

## Features

- Retrieves CPU usage using platform-specific commands.
- Collects RAM usage statistics with OS-specific implementations.
- Gathers disk usage information through compatible commands for different operating systems.
- Easy configuration through environment variables.

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd monitoring-agent
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Create a `.env` file from the example:
   ```
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration settings.

## Usage

To start the monitoring agent, run the following command:
```
node src/index.js
```

## File Structure

- `src/collectors/cpu.js`: Function to retrieve CPU usage.
- `src/collectors/disk.js`: Function to retrieve disk usage.
- `src/collectors/memory.js`: Function to retrieve RAM usage.
- `src/config/index.js`: Configuration settings for the agent.
- `src/agent.js`: Main entry point for the monitoring agent.
- `src/index.js`: Initializes the monitoring agent and starts the collection process.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.