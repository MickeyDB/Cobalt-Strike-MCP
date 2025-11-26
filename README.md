# Cobalt Strike MCP Server

Model Context Protocol server for managing Cobalt Strike operations through natural language commands.

## Prerequisites

- Node.js 18.0.0 or higher
- npm package manager
- Cobalt Strike teamserver with REST API enabled
- Network connectivity to Cobalt Strike teamserver

## Installation

### Windows Installation

#### Prerequisites
1. Install Node.js 18.0.0 or higher from [nodejs.org](https://nodejs.org/)
2. Open PowerShell or Command Prompt as Administrator (for global installation)

#### Global Installation (Recommended)

Install the package globally to make the `cobaltstrike-mcp` command available system-wide:

**PowerShell:**
```powershell
npm install -g .
```

**Command Prompt:**
```cmd
npm install -g .
```

#### Local Installation

For local development:

**PowerShell/Command Prompt:**
```powershell
npm install
npm run build
```

### macOS/Linux Installation

#### Global Installation (Recommended)

Install the package globally to make the `cobaltstrike-mcp` command available system-wide:

```bash
npm install -g .
```

#### Local Installation

For local development:

```bash
npm install
npm run build
```

## Configuration

Before using the MCP server, you need to configure it with your Cobalt Strike teamserver credentials.

### Initial Setup

Run the setup command to configure the server:

```bash
cobaltstrike-mcp --setup
```

This will prompt you for:
- **Teamserver URL**: The full URL to your Cobalt Strike REST API (e.g., `https://teamserver.example.com:50050`)
- **Username**: Your Cobalt Strike username
- **Password**: Your Cobalt Strike password
- **Verify SSL**: Whether to verify SSL certificates (yes/no)

Credentials are stored securely in your OS credential manager (keyring).

### Configuration Location

Configuration files are stored in:
- **Windows**: `%USERPROFILE%\.cobaltstrike-mcp\` or `C:\Users\<username>\.cobaltstrike-mcp\`
- **macOS/Linux**: `~/.cobaltstrike-mcp/`

Files:
- `config.json` - Non-sensitive configuration (URL, SSL settings)
- Credentials are stored in OS keyring (Windows Credential Manager on Windows)

## Usage

### With Claude Desktop

Add the MCP server to your Claude Desktop configuration:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
**Linux**: `~/.config/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "cobaltstrike": {
      "command": "cobaltstrike-mcp",
      "args": []
    }
  }
}
```

### With Cursor

Cursor supports MCP servers through its settings. To configure this MCP server in Cursor:

1. **Open Cursor Settings**:
   - Press `Ctrl+,` (Windows/Linux) or `Cmd+,` (macOS)
   - Or go to `File > Preferences > Settings`

2. **Navigate to MCP Settings**:
   - Search for "MCP" in the settings search bar
   - Or look for "Model Context Protocol" settings

3. **Add the MCP Server**:
   - Click "Add MCP Server" or edit the MCP configuration
   - Add the following configuration:

```json
{
  "mcpServers": {
    "cobaltstrike": {
      "command": "cobaltstrike-mcp",
      "args": []
    }
  }
}
```

**Alternative: Manual Configuration File**

You can also manually edit Cursor's MCP configuration file:

**macOS**: `~/Library/Application Support/Cursor/User/globalStorage/mcp.json`
**Windows**: `%APPDATA%\Cursor\User\globalStorage\mcp.json`
**Linux**: `~/.config/Cursor/User/globalStorage/mcp.json`

**If using local installation** (not globally installed), use the full path:

**Windows:**
```json
{
  "mcpServers": {
    "cobaltstrike": {
      "command": "node",
      "args": ["C:\\Users\\localuser\\Downloads\\cobaltstrike-mcp\\dist\\index.js"]
    }
  }
}
```

**macOS/Linux:**
```json
{
  "mcpServers": {
    "cobaltstrike": {
      "command": "node",
      "args": ["/path/to/cobaltstrike-mcp/dist/index.js"]
    }
  }
}
```

4. **Restart Cursor** after making changes to the configuration.

### Available Tools

#### Teamserver Operations
- `get_teamserver_info` - Get information about the Cobalt Strike teamserver (version, license, stats)
- `test_connection` - Test the connection to the Cobalt Strike REST API server

#### Beacon Operations
- `list_beacons` - List all active beacons in the teamserver
- `get_beacon` - Get detailed information about a specific beacon by ID
- `execute_beacon_command` - Execute a command on a beacon (e.g., "whoami", "ls", "shell", "powershell")
- `get_beacon_output` - Get the output from a beacon (console output)
- `get_beacon_task` - Get the status and output of a specific beacon task
- `kill_beacon` - Kill/remove a beacon from the teamserver
- `note_beacon` - Add or update a note on a beacon

#### Listener Operations
- `list_listeners` - List all active listeners in the teamserver
- `create_listener` - Create a new listener (HTTP, HTTPS, DNS, SMB, etc.)
- `delete_listener` - Delete/remove a listener from the teamserver

## Example Usage

### List all beacons
```
List all active beacons
```

### Execute a command on a beacon
```
Execute "whoami" on beacon abc123
```

### Create a listener
```
Create an HTTP listener named "test" on port 8080
```

### Get beacon output
```
Get the output from beacon abc123
```

## Cobalt Strike REST API

This MCP server interacts with the Cobalt Strike REST API. For detailed API documentation, see:
- [Cobalt Strike REST API Documentation](https://hstechdocs.helpsystems.com/manuals/cobaltstrike/current/userguide/content/api/index.html)

### Common API Endpoints Used

- `GET /api/v1/version` - Get teamserver version
- `GET /api/v1/info` - Get teamserver information
- `GET /api/v1/beacons` - List all beacons
- `GET /api/v1/beacons/{id}` - Get beacon details
- `POST /api/v1/beacons/{id}/command` - Execute command on beacon
- `GET /api/v1/beacons/{id}/output` - Get beacon output
- `GET /api/v1/listeners` - List all listeners
- `POST /api/v1/listeners` - Create a listener
- `DELETE /api/v1/listeners/{id}` - Delete a listener

## Security Considerations

⚠️ **Important Security Notes:**

- This tool is for authorized security testing and red team operations only
- Credentials are stored in your OS credential manager
- SSL certificate verification can be disabled for testing (not recommended for production)
- All operations are logged by the Cobalt Strike teamserver
- Use with appropriate authorization and in compliance with applicable laws

## Troubleshooting

### Connection Issues

1. **Verify REST API is enabled**: Ensure the Cobalt Strike REST API server is running
2. **Check URL and credentials**: Verify the teamserver URL, username, and password are correct
3. **Test connection**: Use the `test_connection` tool to verify connectivity
4. **SSL issues**: If using self-signed certificates, disable SSL verification during setup

### Configuration Problems

1. **Re-run setup**: Run `cobaltstrike-mcp --setup` to reconfigure
2. **Check config file**: 
   - **Windows**: Verify `%USERPROFILE%\.cobaltstrike-mcp\config.json` exists and is valid
   - **macOS/Linux**: Verify `~/.cobaltstrike-mcp/config.json` exists and is valid
3. **Check keyring**: 
   - **Windows**: Check Windows Credential Manager for "cobaltstrike-mcp" entries
   - **macOS**: Check Keychain Access
   - **Linux**: Check your system keyring (GNOME Keyring, KWallet, etc.)

### Common Errors

- **"Configuration not found"**: Run `cobaltstrike-mcp --setup`
- **"Connection failed"**: Check teamserver URL, network connectivity, and REST API status
- **"Authentication failed"**: Verify username and password are correct

## Development

### Building

```bash
npm run build
```

### Development Mode

```bash
npm run dev
```

### Watch Mode

```bash
npm run watch
```

## License

GPL-3.0

## References

- [Cobalt Strike Documentation](https://hstechdocs.helpsystems.com/manuals/cobaltstrike/current/userguide/content/toc.html)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Anthropic MCP Documentation](https://docs.anthropic.com/en/docs/agents-and-tools/mcp-connector)

