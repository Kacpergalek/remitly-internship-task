import { Redis } from 'ioredis'; 
import type { Stock, AuditLogEntry } from './types.js';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

export const storage = {
  async getBankStocks(): Promise<Stock[]> {
    const data = await redis.hgetall('bank:stocks');
    return Object.entries(data).map(([name, quantity]) => ({
      name,
      quantity: parseInt(quantity as string) // Rzutowanie na string
    }));
  },

  async setBankStocks(stocks: Stock[]) {
    await redis.del('bank:stocks');
    for (const stock of stocks) {
      await redis.hset('bank:stocks', stock.name, stock.quantity);
    }
  },

  async getWallet(walletId: string): Promise<Stock[]> {
    const data = await redis.hgetall(`wallet:${walletId}`);
    return Object.entries(data).map(([name, quantity]) => ({
      name,
      quantity: parseInt(quantity as string) // Rzutowanie na string
    }));
  },

  async addLog(entry: AuditLogEntry) {
    await redis.rpush('audit_log', JSON.stringify(entry));
  },

  async updateTransaction(walletId: string, stockName: string, bankDelta: number, walletDelta: number, type: 'buy' | 'sell') {
    await redis.hincrby('bank:stocks', stockName, bankDelta);
    await redis.hincrby(`wallet:${walletId}`, stockName, walletDelta);
    
    await this.addLog({
      type,
      wallet_id: walletId,
      stock_name: stockName
    });
  },

  async getLogs(): Promise<AuditLogEntry[]> {
    const logs = await redis.lrange('audit_log', 0, -1);
    return logs.map((l: string) => JSON.parse(l)); // Dodano typ (l: string)
  }
};