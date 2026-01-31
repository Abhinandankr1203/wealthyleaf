import type { Request, Response } from 'express';
import { popularStocks, popularMutualFunds, portfolioPerformance } from '../data.js';

export const getInvestments = (req: Request, res: Response) => {
  res.json({ popularStocks, popularMutualFunds });
};

export const getInvestmentById = (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: 'Investment ID is required' });
  }
  const allInvestments = [...popularStocks, ...popularMutualFunds];
  const investment = allInvestments.find((inv) => inv.id === id);

  if (investment) {
    // In a real app, you would fetch detailed data for this investment.
    // Here, we'll just add the generic performance data.
    res.json({ ...investment, performance: portfolioPerformance });
  } else {
    res.status(404).json({ message: 'Investment not found' });
  }
};
