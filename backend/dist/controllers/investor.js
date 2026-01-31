import { portfolioHoldings, portfolioPerformance, assetAllocation } from '../data.js';
export const getInvestorDashboard = (req, res) => {
    // In a real app, you'd fetch this data based on the logged-in user.
    res.json({
        portfolio: portfolioHoldings,
        performance: portfolioPerformance,
        assetAllocation: assetAllocation,
    });
};
