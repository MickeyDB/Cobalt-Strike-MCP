# Cobalt Strike MCP Server

Model Context Protocol server for managing Cobalt Strike operations through natural language commands.
Currently only tested with Cursor and Claude on Windows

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

### macOS/Linux Installation

#### Global Installation (Recommended)

Install the package globally to make the `cobaltstrike-mcp` command available system-wide:

```bash
npm install -g .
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

## Cobalt Strike REST API

This MCP server interacts with the Cobalt Strike REST API. For detailed API documentation, see:
- [Cobalt Strike REST API Documentation](https://hstechdocs.helpsystems.com/manuals/cobaltstrike/current/userguide/content/api/index.html)

## Security Considerations

⚠️ **Important Security Notes:**

- This tool is for authorized security testing and red team operations only
- Credentials are stored in your OS credential manager
- SSL certificate verification can be disabled for testing (not recommended for production)
- All operations are logged by the Cobalt Strike teamserver
- Use with appropriate authorization and in compliance with applicable laws

## License

GPL-3.0

## References

- [Cobalt Strike Documentation](https://hstechdocs.helpsystems.com/manuals/cobaltstrike/current/userguide/content/toc.html)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Anthropic MCP Documentation](https://docs.anthropic.com/en/docs/agents-and-tools/mcp-connector)

