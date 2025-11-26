/**
 * Listener-related MCP tools
 */

import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { CobaltStrikeClient } from '../api/client.js';

export function createListenerTools(client: CobaltStrikeClient): Tool[] {
  return [
    {
      name: 'list_listeners',
      description: 'List all active listeners in the Cobalt Strike teamserver',
      inputSchema: {
        type: 'object',
        properties: {},
      },
    },
    {
      name: 'create_listener',
      description: 'Create a new listener (HTTP, HTTPS, DNS, SMB, etc.)',
      inputSchema: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Name for the listener',
          },
          payload: {
            type: 'string',
            description: 'Payload type (e.g., "windows/beacon_http/reverse_http", "windows/beacon_https/reverse_https")',
          },
          port: {
            type: 'number',
            description: 'Port number for the listener',
          },
          host: {
            type: 'string',
            description: 'Host address (optional, defaults to teamserver address)',
          },
        },
        required: ['name', 'payload', 'port'],
      },
    },
    {
      name: 'delete_listener',
      description: 'Delete/remove a listener from the teamserver',
      inputSchema: {
        type: 'object',
        properties: {
          listenerId: {
            type: 'string',
            description: 'The ID of the listener to delete',
          },
        },
        required: ['listenerId'],
      },
    },
  ];
}

export async function handleListenerTool(
  name: string,
  args: any,
  client: CobaltStrikeClient
): Promise<string> {
  switch (name) {
    case 'list_listeners':
      const listeners = await client.listListeners();
      return JSON.stringify(listeners, null, 2);

    case 'create_listener':
      const listener = await client.createListener(
        args.name,
        args.payload,
        args.port,
        args.host
      );
      return JSON.stringify(listener, null, 2);

    case 'delete_listener':
      const deleted = await client.deleteListener(args.listenerId);
      return JSON.stringify({ success: deleted, message: deleted ? 'Listener deleted successfully' : 'Failed to delete listener' }, null, 2);

    default:
      throw new Error(`Unknown listener tool: ${name}`);
  }
}

