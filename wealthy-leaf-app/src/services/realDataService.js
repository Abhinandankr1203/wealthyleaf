// Real Data Service - Integrates all free data sources
import { amfiDataService } from './amfiDataService';
import { fallbackDataService } from './fallbackDataService';

class RealDataService {
  constructor() {
    this.amfiService = amfiDataService;
    this.fallbackService = fallbackDataService;
    this.cache = new Map();
    this.isInitialized = false;
    this.useFallback = false; // Use real data in production
  }

  // Initialize the service
  async initialize() {
    if (this.isInitialized) return;
    
    try {
      console.log('Initializing Real Data Service...');
      
      // Try to pre-load fund data, fallback if fails
      try {
        await this.amfiService.getAllFunds();
        console.log('✅ Real AMFI data service initialized');
      } catch (amfiError) {
        console.log('⚠️ AMFI service failed, using fallback data');
        this.useFallback = true;
      }
      
      this.isInitialized = true;
      console.log('Real Data Service initialized successfully');
    } catch (error) {
      console.error('Error initializing Real Data Service:', error);
      this.useFallback = true;
    }
  }

  // Get portfolio holdings with real data
  async getPortfolioHoldings() {
    try {
      // Try real data first, fallback to sample data if needed
      if (this.useFallback) {
        console.log('📊 Using fallback data for portfolio holdings');
        return await this.fallbackService.getPortfolioHoldings();
      }

      await this.initialize();
      
      // Get top performing funds for demo portfolio
      const topFunds = await this.amfiService.getTopFunds(15);
      
      // Transform to match existing portfolio interface
      const portfolioHoldings = topFunds.map((fund, index) => ({
        id: fund.schemeCode,
        name: fund.schemeName,
        amc: fund.amc,
        category: fund.category,
        currentPrice: fund.nav,
        quantity: this.generateRandomQuantity(),
        avgBuyPrice: this.calculateAvgBuyPrice(fund.nav),
        returns1Y: fund.returns1Y,
        returns3Y: fund.returns3Y,
        returns5Y: fund.returns5Y,
        expenseRatio: fund.expenseRatio,
        riskRating: fund.riskRating,
        rating: fund.rating,
        sipAmount: index < 8 ? this.generateSIPAmount() : 0, // First 8 funds have SIP
        lastTransactionDate: this.generateRecentDate(),
        folioNumber: `WL${String(index + 1).padStart(6, '0')}`
      }));

      // Calculate additional fields
      portfolioHoldings.forEach(holding => {
        holding.investedAmount = holding.quantity * holding.avgBuyPrice;
        holding.currentValue = holding.quantity * holding.currentPrice;
        holding.gainLoss = holding.currentValue - holding.investedAmount;
        holding.gainLossPercentage = ((holding.gainLoss / holding.investedAmount) * 100).toFixed(2);
      });

      return portfolioHoldings;
    } catch (error) {
      console.error('Error fetching portfolio holdings:', error);
      console.log('🔄 Switching to fallback data service');
      
      this.useFallback = true;
      return await this.fallbackService.getPortfolioHoldings();
    }
  }

  // Get asset allocation with real data
  async getAssetAllocation() {
    try {
      const holdings = await this.getPortfolioHoldings();
      
      // Group by category
      const categoryTotals = {};
      let totalValue = 0;

      holdings.forEach(holding => {
        const category = holding.category;
        const value = holding.currentValue;
        
        categoryTotals[category] = (categoryTotals[category] || 0) + value;
        totalValue += value;
      });

      // Convert to percentage allocation
      const allocation = Object.entries(categoryTotals).map(([category, value]) => ({
        name: category,
        value: parseFloat(((value / totalValue) * 100).toFixed(1))
      }));

      return allocation;
    } catch (error) {
      console.error('Error calculating asset allocation:', error);
      
      // Return fallback allocation
      return [
        { name: 'Large Cap', value: 45 },
        { name: 'Mid Cap', value: 25 },
        { name: 'Small Cap', value: 15 },
        { name: 'Debt', value: 10 },
        { name: 'ELSS', value: 5 }
      ];
    }
  }

  // Get all available funds for fund explorer
  async getAllFunds() {
    try {
      await this.initialize();
      return await this.amfiService.getAllFunds();
    } catch (error) {
      console.error('Error fetching all funds:', error);
      return [];
    }
  }

  // Search funds
  async searchFunds(searchTerm) {
    try {
      await this.initialize();
      return await this.amfiService.searchFunds(searchTerm);
    } catch (error) {
      console.error('Error searching funds:', error);
      return [];
    }
  }

  // Get funds by category
  async getFundsByCategory(category) {
    try {
      await this.initialize();
      return await this.amfiService.getFundsByCategory(category);
    } catch (error) {
      console.error('Error fetching funds by category:', error);
      return [];
    }
  }

  // Get market summary
  async getMarketSummary() {
    try {
      await this.initialize();
      return await this.amfiService.getMarketSummary();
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
  }

  // Get fund performance data for charts
  async getFundPerformance(schemeCode, period = '1Y') {
    try {
      const fund = await this.amfiService.getFundDetails(schemeCode);
      
      if (!fund) return null;

      // Generate mock historical data for charts
      // In production, this would come from historical NAV data
      const dataPoints = this.generatePerformanceData(fund.nav, period);
      
      return {
        fund: fund,
        performance: dataPoints,
        period: period
      };
    } catch (error) {
      console.error('Error fetching fund performance:', error);
      return null;
    }
  }

  // Helper methods
  generateRandomQuantity() {
    return Math.floor(Math.random() * 5000) + 100;
  }

  calculateAvgBuyPrice(currentNAV) {
    // Generate average buy price (slightly lower than current for gains)
    const variation = 0.8 + (Math.random() * 0.4); // 0.8 to 1.2
    return parseFloat((currentNAV * variation).toFixed(2));
  }

  generateSIPAmount() {
    const amounts = [1000, 2000, 3000, 5000, 10000];
    return amounts[Math.floor(Math.random() * amounts.length)];
  }

  generateRecentDate() {
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  }

  generatePerformanceData(currentNAV, period) {
    const dataPoints = [];
    const days = period === '1Y' ? 365 : period === '3Y' ? 1095 : 30;
    
    let nav = currentNAV * 0.8; // Start from 80% of current NAV
    const dailyGrowth = Math.pow(currentNAV / nav, 1 / days);
    
    for (let i = 0; i < days; i += Math.floor(days / 50)) {
      const date = new Date();
      date.setDate(date.getDate() - (days - i));
      
      nav *= dailyGrowth * (0.98 + Math.random() * 0.04); // Add some volatility
      
      dataPoints.push({
        date: date.toISOString().split('T')[0],
        nav: parseFloat(nav.toFixed(2))
      });
    }
    
    return dataPoints;
  }

  getFallbackPortfolioData() {
    // Fallback demo data in case of API failure
    return [
      {
        id: 'DEMO001',
        name: 'Demo Large Cap Fund',
        amc: 'Demo AMC',
        category: 'Large Cap',
        currentPrice: 156.78,
        quantity: 1000,
        avgBuyPrice: 145.50,
        returns1Y: 18.5,
        returns3Y: 15.2,
        returns5Y: 12.8,
        expenseRatio: 1.85,
        riskRating: 'Moderate',
        rating: 4.2,
        sipAmount: 5000,
        investedAmount: 145500,
        currentValue: 156780,
        gainLoss: 11280,
        gainLossPercentage: '7.75'
      }
    ];
  }
}

// Export singleton instance
export const realDataService = new RealDataService();
export default RealDataService;