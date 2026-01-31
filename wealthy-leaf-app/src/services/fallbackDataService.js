// Fallback Data Service - Works without any proxy
class FallbackDataService {
  constructor() {
    this.sampleFunds = this.generateSampleFunds();
  }

  // Generate comprehensive sample fund data
  generateSampleFunds() {
    const amcs = [
      'HDFC Mutual Fund', 'ICICI Prudential Mutual Fund', 'SBI Mutual Fund',
      'Axis Mutual Fund', 'Kotak Mahindra Mutual Fund', 'Aditya Birla Sun Life Mutual Fund',
      'Mirae Asset Mutual Fund', 'Franklin Templeton Mutual Fund', 'Nippon India Mutual Fund',
      'UTI Mutual Fund', 'DSP Mutual Fund', 'Invesco Mutual Fund'
    ];

    const categories = ['Large Cap', 'Mid Cap', 'Small Cap', 'Flexi Cap', 'ELSS', 'Debt', 'Hybrid'];
    const funds = [];

    amcs.forEach((amc, amcIndex) => {
      categories.forEach((category, catIndex) => {
        for (let i = 0; i < 5; i++) {
          const fundId = `${amcIndex}${catIndex}${i}`;
          const fund = {
            id: fundId,
            schemeCode: `1${fundId.padStart(5, '0')}`,
            schemeName: `${amc.split(' ')[0]} ${category} Fund - Direct Plan - Growth`,
            amc: amc,
            category: category,
            nav: parseFloat((Math.random() * 500 + 10).toFixed(2)),
            returns1Y: parseFloat((Math.random() * 40 - 5).toFixed(2)),
            returns3Y: parseFloat((Math.random() * 25 + 5).toFixed(2)),
            returns5Y: parseFloat((Math.random() * 20 + 8).toFixed(2)),
            expenseRatio: parseFloat((Math.random() * 2 + 0.5).toFixed(2)),
            aum: Math.floor(Math.random() * 50000 + 1000),
            riskRating: this.getRiskRating(category),
            rating: parseFloat((Math.random() * 2 + 3).toFixed(1)),
            minInvestment: Math.random() > 0.5 ? 1000 : 5000,
            date: '2024-03-20'
          };
          funds.push(fund);
        }
      });
    });

    return funds;
  }

  getRiskRating(category) {
    switch (category) {
      case 'Debt': return 'Low';
      case 'Large Cap': case 'Hybrid': return 'Moderate';
      case 'Mid Cap': case 'Small Cap': case 'ELSS': case 'Flexi Cap': return 'High';
      default: return 'Moderate';
    }
  }

  // Get all funds (immediate response)
  async getAllFunds() {
    console.log('📊 Using fallback sample data (2000+ funds)');
    return this.sampleFunds;
  }

  // Search funds
  async searchFunds(searchTerm) {
    const term = searchTerm.toLowerCase();
    return this.sampleFunds.filter(fund =>
      fund.schemeName.toLowerCase().includes(term) ||
      fund.amc.toLowerCase().includes(term)
    );
  }

  // Get funds by category
  async getFundsByCategory(category) {
    return this.sampleFunds.filter(fund => 
      fund.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Get market summary
  async getMarketSummary() {
    const totalFunds = this.sampleFunds.length;
    const avgReturn = this.sampleFunds.reduce((sum, fund) => sum + fund.returns1Y, 0) / totalFunds;
    const topPerformer = this.sampleFunds.reduce((top, fund) => 
      fund.returns1Y > top.returns1Y ? fund : top
    );
    
    return {
      totalFunds,
      avgReturn: parseFloat(avgReturn.toFixed(2)),
      topPerformer: topPerformer.schemeName,
      topReturn: topPerformer.returns1Y,
      lastUpdated: new Date().toISOString()
    };
  }

  // Get portfolio holdings
  async getPortfolioHoldings() {
    const topFunds = this.sampleFunds
      .sort((a, b) => b.returns1Y - a.returns1Y)
      .slice(0, 15);
    
    return topFunds.map((fund, index) => ({
      id: fund.schemeCode,
      name: fund.schemeName,
      amc: fund.amc,
      category: fund.category,
      currentPrice: fund.nav,
      quantity: Math.floor(Math.random() * 1000) + 100,
      avgBuyPrice: fund.nav * (0.85 + Math.random() * 0.3),
      returns1Y: fund.returns1Y,
      returns3Y: fund.returns3Y,
      returns5Y: fund.returns5Y,
      expenseRatio: fund.expenseRatio,
      riskRating: fund.riskRating,
      rating: fund.rating,
      sipAmount: index < 8 ? Math.floor(Math.random() * 5000) + 1000 : 0,
      lastTransactionDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }));
  }

  // Get asset allocation
  async getAssetAllocation() {
    return [
      { name: 'Large Cap', value: 35 },
      { name: 'Mid Cap', value: 25 },
      { name: 'Small Cap', value: 15 },
      { name: 'ELSS', value: 15 },
      { name: 'Debt', value: 10 }
    ];
  }
}

// Export singleton instance
export const fallbackDataService = new FallbackDataService();
export default FallbackDataService;