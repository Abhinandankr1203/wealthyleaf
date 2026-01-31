export declare const portfolioPerformance: {
    date: string;
    value: number;
}[];
export declare const assetAllocation: {
    name: string;
    value: number;
}[];
export declare const portfolioHoldings: {
    id: string;
    name: string;
    quantity: number;
    avgBuyPrice: number;
    currentPrice: number;
    dayChange: number;
    totalValue: number;
    pl: number;
    type: string;
}[];
export declare const popularStocks: {
    id: string;
    name: string;
    price: number;
    change: number;
}[];
export declare const popularMutualFunds: {
    id: string;
    name: string;
    nav: number;
    change: number;
}[];
export declare const brokerMetrics: {
    totalAUM: number;
    totalClients: number;
    commissionYTD: number;
    newClientsThisMonth: number;
};
export declare const commissionHistory: {
    date: string;
    commission: number;
}[];
export declare const brokerClients: {
    id: number;
    name: string;
    email: string;
    totalAUM: number;
    riskProfile: string;
    joinDate: string;
    portfolioHoldings: {
        id: string;
        name: string;
        quantity: number;
        avgBuyPrice: number;
        currentPrice: number;
        dayChange: number;
        totalValue: number;
        pl: number;
        type: string;
    }[];
    assetAllocation: {
        name: string;
        value: number;
    }[];
}[];
export declare const brokerLeads: {
    id: number;
    name: string;
    email: string;
    phone: string;
    status: string;
    lastContacted: string;
}[];
export declare const adminMetrics: {
    totalUsers: number;
    totalBrokers: number;
    totalAUM: number;
    newSignups: number;
};
export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    joinDate: string;
    password?: string;
}
export declare let platformUsers: User[];
//# sourceMappingURL=data.d.ts.map