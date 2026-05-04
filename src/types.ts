export interface Stock {
  name: string;
  quantity: number;
}

export interface AuditLogEntry {
  type: 'buy' | 'sell';
  wallet_id: string;
  stock_name: string;
}

export type TransactionType = 'buy' | 'sell';