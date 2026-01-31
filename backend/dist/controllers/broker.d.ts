import type { Request, Response } from 'express';
export declare const getBrokerDashboard: (req: Request, res: Response) => void;
export declare const getBrokerClients: (req: Request, res: Response) => void;
export declare const getBrokerClientById: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
export declare const getBrokerLeads: (req: Request, res: Response) => void;
export declare const addBrokerLead: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
export declare const deleteBrokerLead: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=broker.d.ts.map