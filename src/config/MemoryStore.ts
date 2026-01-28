/**
 * Memory Store for session management
 * Simple in-memory storage implementation
 */

interface SessionData {
  data: Record<string, any>;
  expiresAt: number;
}

class MemoryStore {
  private store: Map<string, SessionData> = new Map();

  /**
   * Set a session
   */
  set(sessionId: string, data: Record<string, any>, ttl: number): void {
    this.store.set(sessionId, {
      data,
      expiresAt: Date.now() + ttl * 1000,
    });
  }

  /**
   * Get a session
   */
  get(sessionId: string): Record<string, any> | null {
    const session = this.store.get(sessionId);

    if (!session) {
      return null;
    }

    // Check if session has expired
    if (Date.now() > session.expiresAt) {
      this.store.delete(sessionId);
      return null;
    }

    return session.data;
  }

  /**
   * Delete a session
   */
  delete(sessionId: string): boolean {
    return this.store.delete(sessionId);
  }

  /**
   * Check if a session exists
   */
  has(sessionId: string): boolean {
    const session = this.store.get(sessionId);
    if (!session) {
      return false;
    }
    if (Date.now() > session.expiresAt) {
      this.store.delete(sessionId);
      return false;
    }
    return true;
  }

  /**
   * Clear all sessions
   */
  clear(): void {
    this.store.clear();
  }

  /**
   * Get all session IDs
   */
  keys(): string[] {
    const now = Date.now();
    const validKeys: string[] = [];

    for (const [id, session] of this.store.entries()) {
      if (now <= session.expiresAt) {
        validKeys.push(id);
      } else {
        this.store.delete(id);
      }
    }

    return validKeys;
  }

  /**
   * Clean up expired sessions
   */
  cleanup(): void {
    const now = Date.now();

    for (const [id, session] of this.store.entries()) {
      if (now > session.expiresAt) {
        this.store.delete(id);
      }
    }
  }
}

export default MemoryStore;