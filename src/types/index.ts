/**
 * Type definitions for Cobalt Strike MCP Server
 */

export interface CobaltStrikeConfig {
  url: string;
  username: string;
  password: string;
  verifySSL?: boolean;
}

export interface Beacon {
  id: string;
  pid: number;
  arch: string;
  user: string;
  computer: string;
  internal: string;
  external: string;
  last: string;
  note?: string;
}

export interface Listener {
  id: string;
  name: string;
  payload: string;
  port: number;
  host?: string;
}

export interface Session {
  id: string;
  beacon: string;
  input: string;
  output: string;
  timestamp: string;
}

export interface TeamServerInfo {
  version: string;
  license: string;
  users: number;
  beacons: number;
  listeners: number;
}

export interface BeaconCommand {
  command: string;
  beaconId: string;
  args?: string[];
}

export interface BeaconTask {
  id: string;
  beacon: string;
  command: string;
  status: string;
  output?: string;
}

export interface TaskSummary {
  taskId: string;
  bid: string;
  jid?: number;
  taskCommand: string;
  user: string;
  created: string;
  updated?: string;
  taskStatus: 'NOT_FOUND' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'OUTPUT_RECEIVED';
}

export interface Credential {
  id: string;
  user: string;
  password: string;
  realm: string;
  note?: string;
  host?: string;
  source?: string;
  created?: string;
}

export interface PayloadResult {
  status: string;
  notes?: string;
  informationFileName?: string;
  payloadFileName?: string;
  size?: number;
  created?: string;
  hashes?: {
    md5?: string;
    sha1?: string;
    sha256?: string;
  };
  inputs?: any;
}

export interface Screenshot {
  id: string;
  bid: string;
  user: string;
  computer: string;
  timestamp: number;
  title: string;
}

export interface Keystroke {
  id: string;
  bid: string;
  keystrokes: any[];
  session: number;
  host: string;
  title: string;
  user: string;
  timestamp: string;
}

export interface Download {
  id: string;
  bid: string;
  filename: string;
  size: number;
  path: string;
  timestamp: string;
}

