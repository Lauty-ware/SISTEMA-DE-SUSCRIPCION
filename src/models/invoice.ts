import { v4 as uuidv4 } from 'uuid';

export interface IInvoice {
    id: string;
    userId: string;
    subscriptionId: string;
    amount: number;
    currency: string;
    description: string;
    createdAt: Date;
    paidAt: Date;
}

export class Invoice implements IInvoice {
    id: string;
    userId: string;
    subscriptionId: string;
    amount: number;
    currency: string;
    description: string;
    createdAt: Date;
    paidAt: Date;

    constructor(userId: string, subscriptionId: string, amount: number, description: string) {
        this.id = uuidv4();
        this.userId = userId;
        this.subscriptionId = subscriptionId;
        this.amount = amount;
        this.currency = 'USD';
        this.description = description;
        this.createdAt = new Date();
        this.paidAt = new Date();
    }
}