import type Redis from "ioredis";

export class SessionService {
  constructor(
    private readonly valkey: Redis,
    private readonly ttlSeconds: number,
  ) {}

  async createSession(userId: number): Promise<string> {
    const sessionId = crypto.randomUUID();
    await this.valkey.set(
      this.sessionKey(sessionId),
      String(userId),
      "EX",
      this.ttlSeconds,
    );

    return sessionId;
  }

  async getUserId(sessionId: string): Promise<number | null> {
    const value = await this.valkey.get(this.sessionKey(sessionId));
    if (!value) {
      return null;
    }
    const userId = Number(value);
    return Number.isSafeInteger(userId) && userId > 0 ? userId : null;
  }

  async deleteSession(sessionId: string): Promise<void> {
    await this.valkey.del(this.sessionKey(sessionId));
  }

  getSessionTTL(): number {
    return this.ttlSeconds;
  }

  private sessionKey(sessionId: string): string {
    return `session:${sessionId}`;
  }
}
