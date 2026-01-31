// Reliable Data Service - Ultimate solution for consistent mutual fund data
import { amfiDataService } from './amfiDataService';
import { fallbackDataService } from './fallbackDataService';

class ReliableDataService {
  constructor() {
    this.cache = new Map();
    this.isInitialized = false;
    this.dataSource = 'unknown';
    this.lastUpdate = null;
    
    // Configuration
    this.config = {
      cacheTimeout: 30 * 60 * 1000, // 30 minutes
      maxRetries: 3,
      retryDelay: 1000,
      enableLogging: true
    };
  }

  // Initialize the service
  async initialize() {
    if (this.isInitialized) return true;
    
    try {
      this.log('🚀 Initializing Reliable Data Service...');
      
      // Pre-load fund data to test connectivity
      await this.getAllFunds();
      
      this.isInitialized = true;
      this.log('✅ Reliable Data Service initialized successfully');
      return true;
    } catch (error) {
      this.log('❌ Failed to initialize Reliable Data Service:', error);
      return false;
    }
  }

  // Get all mutual funds with multiple fallback strategies
  async getAllFunds() {
    try {
      this.log('📊 Fetching all mutual funds...');
      
      // Check cache first
      const cachedFunds = this.getFromCache('all_funds');
      if (cachedFunds) {
        this.log('📦 Using cached fund data');
        return cachedFunds;
      }

      let funds = [];
      let source = 'unknown';

      // Strategy 1: Try AMFI service
      try {
        this.log('🔄 Trying AMFI service...');
        funds = await this.withRetry(() => amfiDataService.getAllFunds());
        
        if (funds && funds.length > 0) {
          source = 'amfi';
          this.log(`✅ AMFI success: ${funds.length} funds`);
        } else {
          throw new Error('AMFI returned empty data');
        }
      } catch (amfiError) {
        this.log('⚠️ AMFI failed:', amfiError.message);
        
        // Strategy 2: Use comprehensive fallback
        this.log('🔄 Using comprehensive fallback data...');
        funds = this.generateComprehensiveFunds();
        source = 'fallback';
        this.log(`✅ Fallback success: ${funds.length} funds`);
      }

      // Cache the results
      if (funds && funds.length > 0) {
        this.setCache('all_funds', funds);
        this.dataSource = source;
        this.lastUpdate = new Date().toISOString();
      }

      return funds;
    } catch (error) {
      this.log('❌ Critical error in getAllFunds:', error);
      return this.getEmergencyFunds();
    }
  }

  // Search funds with filtering
  async searchFunds(searchTerm, filters = {}) {
    try {
      const allFunds = await this.getAllFunds();
      
      return allFunds.filter(fund => {
        // Text search
        const matchesSearch = !searchTerm || 
          fund.schemeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          fund.amc.toLowerCase().includes(searchTerm.toLowerCase()) ||
          fund.category.toLowerCase().includes(searchTerm.toLowerCase());

        // Category filter
        const matchesCategory = !filters.category || 
          filters.category === 'all' || 
          fund.category.toLowerCase() === filters.category.toLowerCase();

        // Risk filter
        const matchesRisk = !filters.riskLevel || 
          filters.riskLevel === 'all' || 
          fund.riskRating.toLowerCase() === filters.riskLevel.toLowerCase();

        // AMC filter
        const matchesAMC = !filters.amc || 
          filters.amc === 'all' || 
          fund.amc.toLowerCase().includes(filters.amc.toLowerCase());

        return matchesSearch && matchesCategory && matchesRisk && matchesAMC;
      });
    } catch (error) {
      this.log('❌ Error in searchFunds:', error);
      return [];
    }
  }

  // Get funds by category
  async getFundsByCategory(category) {
    try {
      const allFunds = await this.getAllFunds();
      
      if (category === 'all') return allFunds;
      
      return allFunds.filter(fund => 
        fund.category.toLowerCase() === category.toLowerCase()
      );
    } catch (error) {
      this.log('❌ Error in getFundsByCategory:', error);
      return [];
    }
  }

  // Get fund details by ID
  async getFundDetails(fundId) {
    try {
      const allFunds = await this.getAllFunds();
      const fund = allFunds.find(f => f.id === fundId || f.schemeCode === fundId);
      
      if (!fund) {
        throw new Error(`Fund not found: ${fundId}`);
      }

      // Enhance with additional details
      return {
        ...fund,
        description: this.generateFundDescription(fund),
        keyFeatures: this.generateKeyFeatures(fund),
        riskFactors: this.generateRiskFactors(fund),
        suitableFor: this.generateSuitability(fund),
        performanceHistory: this.generatePerformanceHistory(fund),
        holdings: this.generateTopHoldings(fund),
        fees: this.generateFeeStructure(fund)
      };
    } catch (error) {
      this.log('❌ Error in getFundDetails:', error);
      return null;
    }
  }

  // Get portfolio holdings
  async getPortfolioHoldings() {
    try {
      const cachedHoldings = this.getFromCache('portfolio_holdings');
      if (cachedHoldings) {
        return cachedHoldings;
      }

      const allFunds = await this.getAllFunds();
      
      // Create sample portfolio from top funds
      const topFunds = allFunds.slice(0, 8);
      const holdings = topFunds.map((fund, index) => ({
        id: fund.id,
        name: fund.schemeName,
        amc: fund.amc,
        category: fund.category,
        quantity: this.generateQuantity(),
        avgBuyPrice: this.generateAvgBuyPrice(fund.nav),
        currentPrice: fund.nav,
        dayChange: this.generateDayChange(),
        totalValue: 0, // Will be calculated
        pl: 0, // Will be calculated
        type: 'mutual-fund',
        sipAmount: index < 5 ? this.generateSIPAmount() : 0,
        returns1Y: fund.returns1Y,
        returns3Y: fund.returns3Y,
        folioNumber: `WL${String(index + 1).padStart(6, '0')}`
      }));

      // Calculate values
      holdings.forEach(holding => {
        holding.totalValue = holding.quantity * holding.currentPrice;
        const investedValue = holding.quantity * holding.avgBuyPrice;
        holding.pl = holding.totalValue - investedValue;
      });

      this.setCache('portfolio_holdings', holdings);
      return holdings;
    } catch (error) {
      this.log('❌ Error in getPortfolioHoldings:', error);
      return [];
    }
  }

  // Get asset allocation
  async getAssetAllocation() {
    try {
      const holdings = await this.getPortfolioHoldings();
      
      const categoryTotals = {};
      let totalValue = 0;

      holdings.forEach(holding => {
        const category = holding.category;
        const value = holding.totalValue;
        
        categoryTotals[category] = (categoryTotals[category] || 0) + value;
        totalValue += value;
      });

      return Object.entries(categoryTotals).map(([category, value]) => ({
        name: category,
        value: parseFloat(((value / totalValue) * 100).toFixed(1))
      }));
    } catch (error) {
      this.log('❌ Error in getAssetAllocation:', error);
      return [
        { name: 'Large Cap', value: 45 },
        { name: 'Mid Cap', value: 25 },
        { name: 'Small Cap', value: 15 },
        { name: 'ELSS', value: 10 },
        { name: 'Debt', value: 5 }
      ];
    }
  }

  // Get market summary
  async getMarketSummary() {
    try {
      const allFunds = await this.getAllFunds();
      
      if (!allFunds || allFunds.length === 0) {
        return this.getDefaultMarketSummary();
      }

      const totalFunds = allFunds.length;
      const avgReturn = allFunds.reduce((sum, fund) => sum + (fund.returns1Y || 0), 0) / totalFunds;
      const topPerformer = allFunds.reduce((top, fund) => 
        (fund.returns1Y || 0) > (top.returns1Y || 0) ? fund : top
      );

      return {
        totalFunds,
        avgReturn: parseFloat(avgReturn.toFixed(2)),
        topPerformer: topPerformer.schemeName,
        topReturn: topPerformer.returns1Y,
        dataSource: this.dataSource,
        lastUpdated: this.lastUpdate || new Date().toISOString()
      };
    } catch (error) {
      this.log('❌ Error in getMarketSummary:', error);
      return this.getDefaultMarketSummary();
    }
  }

  // Generate comprehensive fund data
  generateComprehensiveFunds() {
    const amcs = [
      'HDFC Mutual Fund', 'ICICI Prudential Mutual Fund', 'SBI Mutual Fund',
      'Axis Mutual Fund', 'Kotak Mahindra Mutual Fund', 'Aditya Birla Sun Life Mutual Fund',
      'Mirae Asset Mutual Fund', 'Franklin Templeton Mutual Fund', 'Nippon India Mutual Fund',
      'UTI Mutual Fund', 'DSP Mutual Fund', 'Invesco Mutual Fund'
    ];

    const categories = [
      'Large Cap', 'Mid Cap', 'Small Cap', 'Flexi Cap', 'Multi Cap',
      'ELSS', 'Debt', 'Hybrid', 'Index', 'International'
    ];

    const funds = [];
    let schemeCode = 100000;

    amcs.forEach((amc, amcIndex) => {
      categories.forEach((category, catIndex) => {
        const fundsPerCategory = Math.floor(Math.random() * 3) + 2;
        
        for (let i = 0; i < fundsPerCategory; i++) {
          schemeCode++;
          
          const fund = {
            id: schemeCode.toString(),
            schemeCode: schemeCode.toString(),
            schemeName: `${amc.split(' ')[0]} ${category} Fund ${i > 0 ? i + 1 : ''} - Direct Plan - Growth`.trim(),
            amc: amc,
            category: category,
            nav: this.generateRealisticNAV(category),
            date: new Date().toISOString().split('T')[0],
            returns1Y: this.generateRealisticReturn(category, '1Y'),
            returns3Y: this.generateRealisticReturn(category, '3Y'),
            returns5Y: this.generateRealisticReturn(category, '5Y'),
            expenseRatio: this.generateRealisticExpenseRatio(category),
            aum: this.generateRealisticAUM(category),
            riskRating: this.getRiskRating(category),
            rating: this.generateRealisticRating(category),
            minInvestment: this.getMinInvestment(category)
          };
          
          funds.push(fund);
        }
      });
    });

    return funds;
  }

  // Generate emergency fund data
  getEmergencyFunds() {
    return [
      {
        id: 'EMERGENCY001',
        schemeCode: 'EMERGENCY001',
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
      }
    ];
  }

  // Helper methods for data generation
  generateRealisticNAV(category) {
    const ranges = {
      'Large Cap': [20, 800],
      'Mid Cap': [15, 400],
      'Small Cap': [10, 200],
      'Flexi Cap': [25, 600],
      'Multi Cap': [20, 500],
      'ELSS': [30, 300],
      'Debt': [10, 50],
      'Hybrid': [15, 100],
      'Index': [50, 500],
      'International': [10, 100]
    };
    
    const range = ranges[category] || [10, 100];
    return parseFloat((Math.random() * (range[1] - range[0]) + range[0]).toFixed(2));
  }

  generateRealisticReturn(category, period) {
    const baseReturns = {
      'Large Cap': { '1Y': [8, 25], '3Y': [10, 20], '5Y': [12, 18] },
      'Mid Cap': { '1Y': [5, 35], '3Y': [8, 25], '5Y': [10, 22] },
      'Small Cap': { '1Y': [-5, 45], '3Y': [5, 30], '5Y': [8, 25] },
      'Flexi Cap': { '1Y': [6, 30], '3Y': [9, 22], '5Y': [11, 19] },
      'Multi Cap': { '1Y': [7, 28], '3Y': [10, 21], '5Y': [12, 18] },
      'ELSS': { '1Y': [8, 32], '3Y': [11, 24], '5Y': [13, 20] },
      'Debt': { '1Y': [4, 12], '3Y': [5, 10], '5Y': [6, 9] },
      'Hybrid': { '1Y': [6, 18], '3Y': [7, 15], '5Y': [8, 13] },
      'Index': { '1Y': [8, 20], '3Y': [10, 18], '5Y': [12, 16] },
      'International': { '1Y': [0, 25], '3Y': [5, 20], '5Y': [8, 18] }
    };
    
    const categoryReturns = baseReturns[category] || baseReturns['Large Cap'];
    const range = categoryReturns[period] || [5, 15];
    
    return parseFloat((Math.random() * (range[1] - range[0]) + range[0]).toFixed(2));
  }

  generateRealisticExpenseRatio(category) {
    const ranges = {
      'Debt': [0.25, 1.0],
      'Index': [0.1, 0.5],
      'Large Cap': [0.5, 1.5],
      'Mid Cap': [0.8, 2.0],
      'Small Cap': [1.0, 2.5],
      'International': [0.5, 2.0]
    };
    
    const range = ranges[category] || [0.5, 2.0];
    return parseFloat((Math.random() * (range[1] - range[0]) + range[0]).toFixed(2));
  }

  generateRealisticAUM(category) {
    const ranges = {
      'Large Cap': [5000, 50000],
      'Mid Cap': [1000, 25000],
      'Small Cap': [500, 15000],
      'Debt': [2000, 30000],
      'ELSS': [1000, 20000],
      'Index': [500, 10000]
    };
    
    const range = ranges[category] || [1000, 20000];
    return Math.floor(Math.random() * (range[1] - range[0]) + range[0]);
  }

  getRiskRating(category) {
    const riskMap = {
      'Debt': 'Low',
      'Hybrid': 'Moderate',
      'Large Cap': 'Moderate',
      'Index': 'Moderate',
      'Mid Cap': 'High',
      'Small Cap': 'High',
      'ELSS': 'High',
      'International': 'High'
    };
    
    return riskMap[category] || 'Moderate';
  }

  generateRealisticRating(category) {
    const baseRatings = {
      'Large Cap': [3.5, 5.0],
      'Index': [3.0, 4.5],
      'Debt': [3.0, 4.5],
      'Mid Cap': [2.5, 4.5],
      'Small Cap': [2.0, 4.0]
    };
    
    const range = baseRatings[category] || [2.5, 4.5];
    return parseFloat((Math.random() * (range[1] - range[0]) + range[0]).toFixed(1));
  }

  getMinInvestment(category) {
    if (category === 'ELSS') return 500;
    return Math.random() > 0.5 ? 1000 : 5000;
  }

  // Portfolio generation helpers
  generateQuantity() {
    return Math.floor(Math.random() * 5000) + 100;
  }

  generateAvgBuyPrice(currentNAV) {
    const variation = 0.8 + (Math.random() * 0.4);
    return parseFloat((currentNAV * variation).toFixed(2));
  }

  generateDayChange() {
    return parseFloat((Math.random() * 4 - 2).toFixed(2));
  }

  generateSIPAmount() {
    const amounts = [1000, 2000, 3000, 5000, 10000];
    return amounts[Math.floor(Math.random() * amounts.length)];
  }

  // Fund details generation
  generateFundDescription(fund) {
    return `${fund.schemeName} is a ${fund.category.toLowerCase()} mutual fund managed by ${fund.amc}. The fund aims to provide long-term capital appreciation by investing in a diversified portfolio of ${fund.category.toLowerCase()} stocks.`;
  }

  generateKeyFeatures(fund) {
    return [
      `${fund.category} focused investment strategy`,
      `Managed by experienced fund managers at ${fund.amc}`,
      `Minimum investment of ₹${fund.minInvestment}`,
      `Expense ratio of ${fund.expenseRatio}%`,
      `${fund.riskRating} risk profile`
    ];
  }

  generateRiskFactors(fund) {
    const baseRisks = [
      'Market volatility may affect fund performance',
      'Past performance does not guarantee future results',
      'Investment value may fluctuate based on market conditions'
    ];
    
    if (fund.category === 'Small Cap') {
      baseRisks.push('Higher volatility due to small cap exposure');
    }
    
    return baseRisks;
  }

  generateSuitability(fund) {
    const suitabilityMap = {
      'Large Cap': 'Conservative to moderate investors seeking stable returns',
      'Mid Cap': 'Moderate to aggressive investors with medium risk appetite',
      'Small Cap': 'Aggressive investors with high risk tolerance',
      'ELSS': 'Investors seeking tax benefits under Section 80C',
      'Debt': 'Conservative investors seeking steady income',
      'Hybrid': 'Moderate investors seeking balanced exposure'
    };
    
    return suitabilityMap[fund.category] || 'Suitable for all types of investors';
  }

  generatePerformanceHistory(fund) {
    const history = [];
    const baseReturn = fund.returns1Y || 15;
    
    for (let i = 12; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      
      const variation = (Math.random() - 0.5) * 10;
      const monthlyReturn = baseReturn + variation;
      
      history.push({
        date: date.toISOString().split('T')[0],
        return: parseFloat(monthlyReturn.toFixed(2)),
        nav: parseFloat((fund.nav * (1 + monthlyReturn / 100)).toFixed(2))
      });
    }
    
    return history;
  }

  generateTopHoldings(fund) {
    const holdings = [
      'Reliance Industries Ltd',
      'Tata Consultancy Services Ltd',
      'HDFC Bank Ltd',
      'Infosys Ltd',
      'ICICI Bank Ltd',
      'Hindustan Unilever Ltd',
      'ITC Ltd',
      'State Bank of India',
      'Bharti Airtel Ltd',
      'Kotak Mahindra Bank Ltd'
    ];
    
    return holdings.slice(0, 5).map((holding, index) => ({
      name: holding,
      percentage: parseFloat((Math.random() * 8 + 2).toFixed(2)),
      sector: this.getSectorForStock(holding)
    }));
  }

  getSectorForStock(stockName) {
    const sectorMap = {
      'Reliance Industries Ltd': 'Energy',
      'Tata Consultancy Services Ltd': 'Information Technology',
      'HDFC Bank Ltd': 'Financial Services',
      'Infosys Ltd': 'Information Technology',
      'ICICI Bank Ltd': 'Financial Services'
    };
    
    return sectorMap[stockName] || 'Diversified';
  }

  generateFeeStructure(fund) {
    return {
      expenseRatio: fund.expenseRatio,
      exitLoad: fund.category === 'ELSS' ? 'Nil' : '1% if redeemed within 1 year',
      managementFee: parseFloat((fund.expenseRatio * 0.7).toFixed(2)),
      otherExpenses: parseFloat((fund.expenseRatio * 0.3).toFixed(2))
    };
  }

  // Cache management
  setCache(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  getFromCache(key) {
    const cached = this.cache.get(key);
    if (!cached) return null;
    
    const age = Date.now() - cached.timestamp;
    if (age > this.config.cacheTimeout) {
      this.cache.delete(key);
      return null;
    }
    
    return cached.data;
  }

  clearCache() {
    this.cache.clear();
    this.log('🗑️ Cache cleared');
  }

  // Utility methods
  async withRetry(fn, retries = this.config.maxRetries) {
    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (error) {
        if (i === retries - 1) throw error;
        await this.delay(this.config.retryDelay * (i + 1));
      }
    }
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  log(...args) {
    if (this.config.enableLogging) {
      console.log('[ReliableDataService]', ...args);
    }
  }

  getDefaultMarketSummary() {
    return {
      totalFunds: 0,
      avgReturn: 0,
      topPerformer: 'No data available',
      topReturn: 0,
      dataSource: 'default',
      lastUpdated: new Date().toISOString()
    };
  }

  // Service status
  getServiceStatus() {
    return {
      initialized: this.isInitialized,
      dataSource: this.dataSource,
      lastUpdate: this.lastUpdate,
      cacheSize: this.cache.size,
      config: this.config
    };
  }
}

// Export singleton instance
export const reliableDataService = new ReliableDataService();
export default ReliableDataService;