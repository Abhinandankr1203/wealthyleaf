// Real data integration with AMFI
import { realDataService } from './realDataService';
import { amfiDataService } from './amfiDataService';

// Portfolio performance data
export const portfolioPerformance = [
  { date: '2023-01-01', value: 100000 },
  { date: '2023-02-01', value: 105000 },
  { date: '2023-03-01', value: 115000 },
  { date: '2023-04-01', value: 110000 },
  { date: '2023-05-01', value: 120000 },
  { date: '2023-06-01', value: 130000 },
  { date: '2023-07-01', value: 140000 },
  { date: '2023-08-01', value: 135000 },
  { date: '2023-09-01', value: 145000 },
  { date: '2023-10-01', value: 150000 },
  { date: '2023-11-01', value: 160000 },
  { date: '2023-12-01', value: 155000 },
];

// Real-time asset allocation (will be updated with real data)
let cachedAssetAllocation = [
  { name: 'Large Cap Funds', value: 45 },
  { name: 'Flexi Cap Funds', value: 25 },
  { name: 'ELSS Funds', value: 20 },
  { name: 'Liquid Funds', value: 10 },
];

// Function to get real asset allocation
export const getAssetAllocation = async () => {
  try {
    const realAllocation = await realDataService.getAssetAllocation();
    cachedAssetAllocation = realAllocation;
    return realAllocation;
  } catch (error) {
    console.error('Error fetching real asset allocation:', error);
    return cachedAssetAllocation;
  }
};

// Export cached asset allocation for backward compatibility
export const assetAllocation = cachedAssetAllocation;

// Real-time portfolio holdings (will be updated with real data)
let cachedPortfolioHoldings = [
  {
    id: '1',
    name: 'Axis Bluechip Fund - Direct Growth',
    quantity: 1250,
    avgBuyPrice: 40,
    currentPrice: 45.67,
    dayChange: 0.85,
    totalValue: 57087,
    pl: 7087,
    type: 'mutual-fund',
    category: 'Large Cap',
    sipAmount: 5000,
    returns1Y: 18.5,
    returns3Y: 15.2
  },
  {
    id: '2',
    name: 'Mirae Asset Large Cap Fund - Direct Growth',
    quantity: 560,
    avgBuyPrice: 75,
    currentPrice: 89.23,
    dayChange: 1.2,
    totalValue: 49969,
    pl: 7969,
    type: 'mutual-fund',
    category: 'Large Cap',
    sipAmount: 3000,
    returns1Y: 16.8,
    returns3Y: 14.5
  },
  {
    id: '3',
    name: 'Parag Parikh Flexi Cap Fund - Direct Growth',
    quantity: 1000,
    avgBuyPrice: 50,
    currentPrice: 65.45,
    dayChange: 0.75,
    totalValue: 65450,
    pl: 15450,
    type: 'mutual-fund',
    category: 'Flexi Cap',
    sipAmount: 4000,
    returns1Y: 22.3,
    returns3Y: 18.7
  },
  {
    id: '4',
    name: 'HDFC Tax Saver (ELSS) - Direct Growth',
    quantity: 800,
    avgBuyPrice: 45,
    currentPrice: 52.30,
    dayChange: 0.45,
    totalValue: 41840,
    pl: 5840,
    type: 'mutual-fund',
    category: 'ELSS',
    sipAmount: 2000,
    returns1Y: 19.8,
    returns3Y: 16.2
  },
  {
    id: '5',
    name: 'ICICI Prudential Liquid Fund - Direct Growth',
    quantity: 95,
    avgBuyPrice: 310,
    currentPrice: 312.45,
    dayChange: 0.05,
    totalValue: 29683,
    pl: 233,
    type: 'mutual-fund',
    category: 'Liquid',
    sipAmount: 0,
    returns1Y: 6.8,
    returns3Y: 6.2
  }
];

// Function to get real portfolio holdings
export const getPortfolioHoldings = async () => {
  try {
    const realHoldings = await realDataService.getPortfolioHoldings();
    cachedPortfolioHoldings = realHoldings;
    return realHoldings;
  } catch (error) {
    console.error('Error fetching real portfolio holdings:', error);
    return cachedPortfolioHoldings;
  }
};

// Export cached portfolio holdings for backward compatibility
export const portfolioHoldings = cachedPortfolioHoldings;

// Function to get all available funds
export const getAllFunds = async () => {
  try {
    console.log('🚀 Fetching all funds from AMFI...');
    
    // Try direct AMFI service first
    let funds = await amfiDataService.getAllFunds();
    
    if (funds && funds.length > 0) {
      console.log(`✅ Successfully loaded ${funds.length} real AMFI funds`);
      return funds;
    }
    
    // Fallback to real data service
    console.log('⚠️ AMFI direct failed, trying real data service...');
    funds = await realDataService.getAllFunds();
    
    if (funds && funds.length > 0) {
      console.log(`✅ Successfully loaded ${funds.length} funds from real data service`);
      return funds;
    }
    
    // Final fallback to demo data
    console.log('⚠️ All real data sources failed, using demo data');
    return getFallbackFunds();
    
  } catch (error) {
    console.error('❌ Error fetching funds:', error);
    console.log('🔄 Using demo fund data');
    return getFallbackFunds();
  }
};

// Fallback funds data
const getFallbackFunds = () => {
  return [
    {
      id: 'DEMO001',
      schemeCode: 'DEMO001',
      schemeName: 'HDFC Top 100 Fund - Direct Plan - Growth',
      amc: 'HDFC Mutual Fund',
      category: 'Large Cap',
      nav: 756.23,
      date: new Date().toISOString().split('T')[0],
      returns1Y: 18.5,
      returns3Y: 15.2,
      returns5Y: 12.8,
      expenseRatio: 1.25,
      aum: 15000,
      riskRating: 'Moderate',
      rating: 4.2,
      minInvestment: 1000
    },
    {
      id: 'DEMO002',
      schemeCode: 'DEMO002',
      schemeName: 'Axis Bluechip Fund - Direct Plan - Growth',
      amc: 'Axis Mutual Fund',
      category: 'Large Cap',
      nav: 45.67,
      date: new Date().toISOString().split('T')[0],
      returns1Y: 16.8,
      returns3Y: 14.5,
      returns5Y: 11.9,
      expenseRatio: 1.15,
      aum: 12500,
      riskRating: 'Moderate',
      rating: 4.0,
      minInvestment: 500
    },
    {
      id: 'DEMO003',
      schemeCode: 'DEMO003',
      schemeName: 'Mirae Asset Large Cap Fund - Direct Plan - Growth',
      amc: 'Mirae Asset Mutual Fund',
      category: 'Large Cap',
      nav: 89.23,
      date: new Date().toISOString().split('T')[0],
      returns1Y: 19.8,
      returns3Y: 16.2,
      returns5Y: 13.5,
      expenseRatio: 1.05,
      aum: 9200,
      riskRating: 'Moderate',
      rating: 4.5,
      minInvestment: 500
    }
  ];
};

// Function to search funds
export const searchFunds = async (searchTerm: string) => {
  try {
    // Try AMFI service first
    let results = await amfiDataService.searchFunds(searchTerm);
    
    if (results && results.length > 0) {
      return results;
    }
    
    // Fallback to real data service
    results = await realDataService.searchFunds(searchTerm);
    
    if (results && results.length > 0) {
      return results;
    }
    
    // Search in fallback data
    const fallbackFunds = getFallbackFunds();
    return fallbackFunds.filter(fund => 
      fund.schemeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fund.amc.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
  } catch (error) {
    console.error('Error searching funds:', error);
    return [];
  }
};

// Function to get market summary
export const getMarketSummary = async () => {
  try {
    return await realDataService.getMarketSummary();
  } catch (error) {
    console.error('Error fetching market summary:', error);
    return {
      totalFunds: 0,
      avgReturn: 0,
      topPerformer: 'N/A',
      topReturn: 0,
      lastUpdated: new Date().toISOString()
    };
  }
};

export const trendingFunds = [
  { id: '1', name: 'Axis Bluechip Fund - Direct Growth', nav: 45.67, change: 0.85, category: 'Large Cap', rating: 5 },
  { id: '2', name: 'Parag Parikh Flexi Cap Fund - Direct Growth', nav: 65.45, change: 0.75, category: 'Flexi Cap', rating: 5 },
  { id: '3', name: 'Mirae Asset Large Cap Fund - Direct Growth', nav: 89.23, change: 1.2, category: 'Large Cap', rating: 4 },
  { id: '4', name: 'HDFC Small Cap Fund - Direct Growth', nav: 78.90, change: 2.1, category: 'Small Cap', rating: 4 },
];

export const popularMutualFunds = [
  { id: '1', name: 'Parag Parikh Flexi Cap Fund', nav: 65, change: 0.5 },
  { id: '2', name: 'Axis Bluechip Fund', nav: 50, change: -0.25 },
  { id: '3', name: 'Mirae Asset Large Cap Fund', nav: 90, change: 1.1 },
  { id: '4', name: 'UTI Nifty Index Fund', nav: 120, change: 0.8 },
];

export const brokerMetrics = {
  totalAUM: 1250000,
  totalClients: 50,
  commissionYTD: 75000,
  newClientsThisMonth: 5,
};

export const commissionHistory = [
  { date: 'Jan', commission: 5000 },
  { date: 'Feb', commission: 6500 },
  { date: 'Mar', commission: 8000 },
  { date: 'Apr', commission: 7000 },
  { date: 'May', commission: 9000 },
  { date: 'Jun', commission: 10000 },
];

export const brokerClients = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', totalAUM: 150000, riskProfile: 'Aggressive', joinDate: '2023-01-15', portfolioHoldings, assetAllocation },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', totalAUM: 250000, riskProfile: 'Moderate', joinDate: '2022-11-20', portfolioHoldings, assetAllocation },
  { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com', totalAUM: 75000, riskProfile: 'Conservative', joinDate: '2023-03-10', portfolioHoldings, assetAllocation },
  { id: 4, name: 'Mary Johnson', email: 'mary.johnson@example.com', totalAUM: 500000, riskProfile: 'Aggressive', joinDate: '2021-05-25', portfolioHoldings, assetAllocation },
  { id: 5, name: 'David Williams', email: 'david.williams@example.com', totalAUM: 25000, riskProfile: 'Conservative', joinDate: '2023-09-01', portfolioHoldings, assetAllocation },
];

export const brokerLeads = [
  { id: 1, name: 'Lead One', email: 'lead1@example.com', phone: '123-456-7890', status: 'New', lastContacted: '2023-10-27' },
  { id: 2, name: 'Lead Two', email: 'lead2@example.com', phone: '234-567-8901', status: 'Contacted', lastContacted: '2023-10-25' },
  { id: 3, name: 'Lead Three', email: 'lead3@example.com', phone: '345-678-9012', status: 'Converted', lastContacted: '2023-10-20' },
  { id: 4, name: 'Lead Four', email: 'lead4@example.com', phone: '456-789-0123', status: 'New', lastContacted: '2023-10-28' },
];

export const adminMetrics = {
  totalUsers: 1500,
  totalBrokers: 50,
  totalAUM: 15000000,
  newSignups: 120,
};

export const platformUsers = [
  { id: 1, name: 'Admin User', email: 'admin@wealthyleaf.com', role: 'Admin', joinDate: '2022-01-01' },
  { id: 2, name: 'Broker One', email: 'broker1@example.com', role: 'Broker', joinDate: '2022-05-10' },
  { id: 3, name: 'Investor John', email: 'john.doe@example.com', role: 'Investor', joinDate: '2023-01-15' },
  { id: 4, name: 'Investor Jane', email: 'jane.smith@example.com', role: 'Investor', joinDate: '2022-11-20' },
  { id: 5, name: 'Broker Two', email: 'broker2@example.com', role: 'Broker', joinDate: '2023-02-20' },
];
