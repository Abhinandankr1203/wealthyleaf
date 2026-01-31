import bcrypt from 'bcrypt';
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
export const assetAllocation = [
    { name: 'Stocks', value: 60 },
    { name: 'Mutual Funds', value: 30 },
    { name: 'Bonds', value: 10 },
];
export const portfolioHoldings = [
    {
        id: '1',
        name: 'Apple Inc. (AAPL)',
        quantity: 50,
        avgBuyPrice: 150,
        currentPrice: 175,
        dayChange: 2.5,
        totalValue: 8750,
        pl: 1250,
        type: 'stock',
    },
    {
        id: '2',
        name: 'Google LLC (GOOGL)',
        quantity: 20,
        avgBuyPrice: 2500,
        currentPrice: 2700,
        dayChange: -15.75,
        totalValue: 54000,
        pl: 4000,
        type: 'stock',
    },
    {
        id: '3',
        name: 'Parag Parikh Flexi Cap Fund',
        quantity: 1000,
        avgBuyPrice: 50,
        currentPrice: 65,
        dayChange: 0.5,
        totalValue: 65000,
        pl: 15000,
        type: 'mutual-fund',
    },
];
export const popularStocks = [
    { id: '1', name: 'Apple Inc. (AAPL)', price: 175, change: 2.5 },
    { id: '2', name: 'Google LLC (GOOGL)', price: 2700, change: -15.75 },
    { id: '3', name: 'Microsoft Corporation (MSFT)', price: 350, change: 5.1 },
    { id: '4', name: 'Amazon.com, Inc. (AMZN)', price: 130, change: -1.2 },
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
const saltRounds = 10;
const adminPassword = bcrypt.hashSync('admin123', saltRounds);
const brokerPassword = bcrypt.hashSync('broker123', saltRounds);
const investorPassword = bcrypt.hashSync('investor123', saltRounds);
export let platformUsers = [
    { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'admin', joinDate: '2022-01-01', password: adminPassword },
    { id: 2, name: 'Broker User', email: 'broker@example.com', role: 'broker', joinDate: '2022-05-10', password: brokerPassword },
    { id: 3, name: 'Investor User', email: 'investor@example.com', role: 'investor', joinDate: '2023-01-15', password: investorPassword },
];
