/**
 * SSE (Server-Sent Events) Broadcaster
 * Manages SSE client connections and broadcasts messages
 */

import type { Response } from 'express';

type SSEClient = Response & {
  write: (data: string) => boolean;
};

const clients = new Set<SSEClient>();

/**
 * Add a new SSE client
 */
export function addClient(client: SSEClient): void {
  clients.add(client);
}

/**
 * Remove an SSE client
 */
export function removeClient(client: SSEClient): void {
  clients.delete(client);
}

/**
 * Broadcast a message to all connected SSE clients
 */
export function broadcast(event: string, data: any): void {
  const message = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;

  for (const client of clients) {
    try {
      client.write(message);
    } catch (error) {
      // Remove disconnected clients
      clients.delete(client);
    }
  }
}

/**
 * Get the number of connected clients
 */
export function getClientCount(): number {
  return clients.size;
}