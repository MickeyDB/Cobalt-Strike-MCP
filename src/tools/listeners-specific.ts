/**
 * Listener-specific operation-related MCP tools
 */

import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { CobaltStrikeClient } from '../api/client.js';

export function createListenerSpecificTools(client: CobaltStrikeClient): Tool[] {
  return [
    // HTTP Listener
    {
      name: 'create_listener_http',
      description: 'Create an HTTP listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the HTTP listener',
          },
          port: {
            type: 'number',
            description: 'Port number',
            minimum: 1,
            maximum: 65535,
          },
          host: {
            type: 'string',
            description: 'Host address (optional)',
          },
        },
        required: ['name', 'port'],
      },
    },
    {
      name: 'get_listener_http',
      description: 'Get HTTP listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the HTTP listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'update_listener_http',
      description: 'Update an HTTP listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the HTTP listener',
          },
          port: {
            type: 'number',
            description: 'Port number',
            minimum: 1,
            maximum: 65535,
          },
          host: {
            type: 'string',
            description: 'Host address (optional)',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_http',
      description: 'Delete an HTTP listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the HTTP listener',
          },
        },
        required: ['name'],
      },
    },
    // HTTPS Listener
    {
      name: 'create_listener_https',
      description: 'Create an HTTPS listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the HTTPS listener',
          },
          port: {
            type: 'number',
            description: 'Port number',
            minimum: 1,
            maximum: 65535,
          },
          host: {
            type: 'string',
            description: 'Host address (optional)',
          },
        },
        required: ['name', 'port'],
      },
    },
    {
      name: 'get_listener_https',
      description: 'Get HTTPS listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the HTTPS listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'update_listener_https',
      description: 'Update an HTTPS listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the HTTPS listener',
          },
          port: {
            type: 'number',
            description: 'Port number',
            minimum: 1,
            maximum: 65535,
          },
          host: {
            type: 'string',
            description: 'Host address (optional)',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_https',
      description: 'Delete an HTTPS listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the HTTPS listener',
          },
        },
        required: ['name'],
      },
    },
    // DNS Listener
    {
      name: 'create_listener_dns',
      description: 'Create a DNS listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the DNS listener',
          },
          host: {
            type: 'string',
            description: 'Host address',
          },
        },
        required: ['name', 'host'],
      },
    },
    {
      name: 'get_listener_dns',
      description: 'Get DNS listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the DNS listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'update_listener_dns',
      description: 'Update a DNS listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the DNS listener',
          },
          host: {
            type: 'string',
            description: 'Host address',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_dns',
      description: 'Delete a DNS listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the DNS listener',
          },
        },
        required: ['name'],
      },
    },
    // SMB Listener
    {
      name: 'create_listener_smb',
      description: 'Create an SMB listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the SMB listener',
          },
          pipe: {
            type: 'string',
            description: 'Named pipe name (optional)',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'get_listener_smb',
      description: 'Get SMB listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the SMB listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_smb',
      description: 'Delete an SMB listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the SMB listener',
          },
        },
        required: ['name'],
      },
    },
    // TCP Listener
    {
      name: 'create_listener_tcp',
      description: 'Create a TCP listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the TCP listener',
          },
          port: {
            type: 'number',
            description: 'Port number',
            minimum: 1,
            maximum: 65535,
          },
          host: {
            type: 'string',
            description: 'Host address (optional)',
          },
        },
        required: ['name', 'port'],
      },
    },
    {
      name: 'get_listener_tcp',
      description: 'Get TCP listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the TCP listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_tcp',
      description: 'Delete a TCP listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the TCP listener',
          },
        },
        required: ['name'],
      },
    },
    // ExternalC2 Listener
    {
      name: 'create_listener_externalC2',
      description: 'Create an ExternalC2 listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the ExternalC2 listener',
          },
          config: {
            type: 'string',
            description: 'ExternalC2 configuration (JSON string)',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'get_listener_externalC2',
      description: 'Get ExternalC2 listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the ExternalC2 listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_externalC2',
      description: 'Delete an ExternalC2 listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the ExternalC2 listener',
          },
        },
        required: ['name'],
      },
    },
    // Foreign HTTP Listener
    {
      name: 'create_listener_foreignHttp',
      description: 'Create a Foreign HTTP listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the Foreign HTTP listener',
          },
          host: {
            type: 'string',
            description: 'Host address',
          },
          port: {
            type: 'number',
            description: 'Port number',
            minimum: 1,
            maximum: 65535,
          },
        },
        required: ['name', 'host', 'port'],
      },
    },
    {
      name: 'get_listener_foreignHttp',
      description: 'Get Foreign HTTP listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the Foreign HTTP listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_foreignHttp',
      description: 'Delete a Foreign HTTP listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the Foreign HTTP listener',
          },
        },
        required: ['name'],
      },
    },
    // Foreign HTTPS Listener
    {
      name: 'create_listener_foreignHttps',
      description: 'Create a Foreign HTTPS listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the Foreign HTTPS listener',
          },
          host: {
            type: 'string',
            description: 'Host address',
          },
          port: {
            type: 'number',
            description: 'Port number',
            minimum: 1,
            maximum: 65535,
          },
        },
        required: ['name', 'host', 'port'],
      },
    },
    {
      name: 'get_listener_foreignHttps',
      description: 'Get Foreign HTTPS listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the Foreign HTTPS listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_foreignHttps',
      description: 'Delete a Foreign HTTPS listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the Foreign HTTPS listener',
          },
        },
        required: ['name'],
      },
    },
    // User-Defined C2 Listener
    {
      name: 'create_listener_userDefinedC2',
      description: 'Create a User-Defined C2 listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the User-Defined C2 listener',
          },
          config: {
            type: 'string',
            description: 'User-Defined C2 configuration (JSON string)',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'get_listener_userDefinedC2',
      description: 'Get User-Defined C2 listener details',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the User-Defined C2 listener',
          },
        },
        required: ['name'],
      },
    },
    {
      name: 'delete_listener_userDefinedC2',
      description: 'Delete a User-Defined C2 listener',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the User-Defined C2 listener',
          },
        },
        required: ['name'],
      },
    },
    // Generic Listener Operations
    {
      name: 'get_listener',
      description: 'Get listener details by name (generic)',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name of the listener',
          },
        },
        required: ['name'],
      },
    },
  ];
}

export async function handleListenerSpecificTool(
  name: string,
  args: any,
  client: CobaltStrikeClient
): Promise<string> {
  switch (name) {
    // HTTP Listener
    case 'create_listener_http':
      const httpListener = await client.createListenerHTTP(args.name, args.port, args.host);
      return JSON.stringify(httpListener, null, 2);

    case 'get_listener_http':
      const httpListenerGet = await client.getListenerHTTP(args.name);
      return JSON.stringify(httpListenerGet, null, 2);

    case 'update_listener_http':
      const httpListenerUpdate = await client.updateListenerHTTP(args.name, args.port, args.host);
      return JSON.stringify({ success: httpListenerUpdate, message: httpListenerUpdate ? 'HTTP listener updated' : 'Failed to update HTTP listener' }, null, 2);

    case 'delete_listener_http':
      const httpListenerDelete = await client.deleteListenerHTTP(args.name);
      return JSON.stringify({ success: httpListenerDelete, message: httpListenerDelete ? 'HTTP listener deleted' : 'Failed to delete HTTP listener' }, null, 2);

    // HTTPS Listener
    case 'create_listener_https':
      const httpsListener = await client.createListenerHTTPS(args.name, args.port, args.host);
      return JSON.stringify(httpsListener, null, 2);

    case 'get_listener_https':
      const httpsListenerGet = await client.getListenerHTTPS(args.name);
      return JSON.stringify(httpsListenerGet, null, 2);

    case 'update_listener_https':
      const httpsListenerUpdate = await client.updateListenerHTTPS(args.name, args.port, args.host);
      return JSON.stringify({ success: httpsListenerUpdate, message: httpsListenerUpdate ? 'HTTPS listener updated' : 'Failed to update HTTPS listener' }, null, 2);

    case 'delete_listener_https':
      const httpsListenerDelete = await client.deleteListenerHTTPS(args.name);
      return JSON.stringify({ success: httpsListenerDelete, message: httpsListenerDelete ? 'HTTPS listener deleted' : 'Failed to delete HTTPS listener' }, null, 2);

    // DNS Listener
    case 'create_listener_dns':
      const dnsListener = await client.createListenerDNS(args.name, args.host);
      return JSON.stringify(dnsListener, null, 2);

    case 'get_listener_dns':
      const dnsListenerGet = await client.getListenerDNS(args.name);
      return JSON.stringify(dnsListenerGet, null, 2);

    case 'update_listener_dns':
      const dnsListenerUpdate = await client.updateListenerDNS(args.name, args.host);
      return JSON.stringify({ success: dnsListenerUpdate, message: dnsListenerUpdate ? 'DNS listener updated' : 'Failed to update DNS listener' }, null, 2);

    case 'delete_listener_dns':
      const dnsListenerDelete = await client.deleteListenerDNS(args.name);
      return JSON.stringify({ success: dnsListenerDelete, message: dnsListenerDelete ? 'DNS listener deleted' : 'Failed to delete DNS listener' }, null, 2);

    // SMB Listener
    case 'create_listener_smb':
      const smbListener = await client.createListenerSMB(args.name, args.pipe);
      return JSON.stringify(smbListener, null, 2);

    case 'get_listener_smb':
      const smbListenerGet = await client.getListenerSMB(args.name);
      return JSON.stringify(smbListenerGet, null, 2);

    case 'delete_listener_smb':
      const smbListenerDelete = await client.deleteListenerSMB(args.name);
      return JSON.stringify({ success: smbListenerDelete, message: smbListenerDelete ? 'SMB listener deleted' : 'Failed to delete SMB listener' }, null, 2);

    // TCP Listener
    case 'create_listener_tcp':
      const tcpListener = await client.createListenerTCP(args.name, args.port, args.host);
      return JSON.stringify(tcpListener, null, 2);

    case 'get_listener_tcp':
      const tcpListenerGet = await client.getListenerTCP(args.name);
      return JSON.stringify(tcpListenerGet, null, 2);

    case 'delete_listener_tcp':
      const tcpListenerDelete = await client.deleteListenerTCP(args.name);
      return JSON.stringify({ success: tcpListenerDelete, message: tcpListenerDelete ? 'TCP listener deleted' : 'Failed to delete TCP listener' }, null, 2);

    // ExternalC2 Listener
    case 'create_listener_externalC2':
      const externalC2Listener = await client.createListenerExternalC2(args.name, args.config);
      return JSON.stringify(externalC2Listener, null, 2);

    case 'get_listener_externalC2':
      const externalC2ListenerGet = await client.getListenerExternalC2(args.name);
      return JSON.stringify(externalC2ListenerGet, null, 2);

    case 'delete_listener_externalC2':
      const externalC2ListenerDelete = await client.deleteListenerExternalC2(args.name);
      return JSON.stringify({ success: externalC2ListenerDelete, message: externalC2ListenerDelete ? 'ExternalC2 listener deleted' : 'Failed to delete ExternalC2 listener' }, null, 2);

    // Foreign HTTP Listener
    case 'create_listener_foreignHttp':
      const foreignHttpListener = await client.createListenerForeignHTTP(args.name, args.host, args.port);
      return JSON.stringify(foreignHttpListener, null, 2);

    case 'get_listener_foreignHttp':
      const foreignHttpListenerGet = await client.getListenerForeignHTTP(args.name);
      return JSON.stringify(foreignHttpListenerGet, null, 2);

    case 'delete_listener_foreignHttp':
      const foreignHttpListenerDelete = await client.deleteListenerForeignHTTP(args.name);
      return JSON.stringify({ success: foreignHttpListenerDelete, message: foreignHttpListenerDelete ? 'Foreign HTTP listener deleted' : 'Failed to delete Foreign HTTP listener' }, null, 2);

    // Foreign HTTPS Listener
    case 'create_listener_foreignHttps':
      const foreignHttpsListener = await client.createListenerForeignHTTPS(args.name, args.host, args.port);
      return JSON.stringify(foreignHttpsListener, null, 2);

    case 'get_listener_foreignHttps':
      const foreignHttpsListenerGet = await client.getListenerForeignHTTPS(args.name);
      return JSON.stringify(foreignHttpsListenerGet, null, 2);

    case 'delete_listener_foreignHttps':
      const foreignHttpsListenerDelete = await client.deleteListenerForeignHTTPS(args.name);
      return JSON.stringify({ success: foreignHttpsListenerDelete, message: foreignHttpsListenerDelete ? 'Foreign HTTPS listener deleted' : 'Failed to delete Foreign HTTPS listener' }, null, 2);

    // User-Defined C2 Listener
    case 'create_listener_userDefinedC2':
      const userDefinedC2Listener = await client.createListenerUserDefinedC2(args.name, args.config);
      return JSON.stringify(userDefinedC2Listener, null, 2);

    case 'get_listener_userDefinedC2':
      const userDefinedC2ListenerGet = await client.getListenerUserDefinedC2(args.name);
      return JSON.stringify(userDefinedC2ListenerGet, null, 2);

    case 'delete_listener_userDefinedC2':
      const userDefinedC2ListenerDelete = await client.deleteListenerUserDefinedC2(args.name);
      return JSON.stringify({ success: userDefinedC2ListenerDelete, message: userDefinedC2ListenerDelete ? 'User-Defined C2 listener deleted' : 'Failed to delete User-Defined C2 listener' }, null, 2);

    // Generic Listener
    case 'get_listener':
      const genericListener = await client.getListener(args.name);
      return JSON.stringify(genericListener, null, 2);

    default:
      throw new Error(`Unknown listener-specific tool: ${name}`);
  }
}

