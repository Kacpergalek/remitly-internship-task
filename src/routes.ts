import { FastifyInstance } from 'fastify';
import { storage } from './storage.js';
import { TransactionType } from './types.js';

export async function stockRoutes(fastify: FastifyInstance) {
  

  fastify.get('/stocks', async () => {
    const stocks = await storage.getBankStocks();
    return { stocks };
  });


  fastify.post<{ Body: { stocks: any[] } }>('/stocks', async (request, reply) => {
    await storage.setBankStocks(request.body.stocks);
    return reply.status(200).send();
  });


  fastify.get<{ Params: { wallet_id: string } }>('/wallets/:wallet_id', async (request) => {
    const stocks = await storage.getWallet(request.params.wallet_id);
    return { id: request.params.wallet_id, stocks };
  });

  fastify.get<{ Params: { wallet_id: string, stock_name: string } }>(
    '/wallets/:wallet_id/stocks/:stock_name',
    async (request) => {
      const stocks = await storage.getWallet(request.params.wallet_id);
      const stock = stocks.find(s => s.name === request.params.stock_name);
      return stock ? stock.quantity : 0;
    }
  );


  fastify.post<{ 
    Params: { wallet_id: string, stock_name: string },
    Body: { type: TransactionType } 
  }>('/wallets/:wallet_id/stocks/:stock_name', async (request, reply) => {
    const { wallet_id, stock_name } = request.params;
    const { type } = request.body;

    const bankStocks = await storage.getBankStocks();
    const bankStock = bankStocks.find(s => s.name === stock_name);


    if (!bankStock && type === 'buy') {
      return reply.status(404).send({ error: 'Stock not found in bank' });
    }

    if (type === 'buy') {

      if (bankStock!.quantity <= 0) {
        return reply.status(400).send({ error: 'Bank out of stock' });
      }

      await storage.updateTransaction(wallet_id, stock_name, -1, 1, 'buy');
    } else {

      const walletStocks = await storage.getWallet(wallet_id);
      const userStock = walletStocks.find(s => s.name === stock_name);
      if (!userStock || userStock.quantity <= 0) {
        return reply.status(400).send({ error: 'No stock in wallet to sell' });
      }

      await storage.updateTransaction(wallet_id, stock_name, 1, -1, 'sell');
    }

    return reply.status(200).send();
  });


  fastify.get('/log', async () => {
    const log = await storage.getLogs();
    return { log };
  });

  
  fastify.post('/chaos', async () => {
    console.log("Chaos mode activated! Killing instance...");
    process.exit(1);
  });
}