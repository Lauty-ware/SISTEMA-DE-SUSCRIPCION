import { v4 as uuidv4 } from 'uuid';

export enum PlanType {
    FREE = 'FREE',
    PREMIUM = 'PREMIUM',
    PRO = 'PRO'
}

export enum SubscriptionStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    EXPIRED = 'EXPIRED',
    CANCELLED = 'CANCELLED'
}

export interface ISubscription {
    id: string;
    userId: string;
    plan: string;
    planType?: PlanType;
    status: string;
    startDate: Date;
    endDate: Date;
    lastPaymentDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}

export class Subscription implements ISubscription {
    id: string;
    userId: string;
    plan: string;
    planType?: PlanType;
    status: string;
    startDate: Date;
    endDate: Date;
    lastPaymentDate?: Date;
    createdAt: Date;
    updatedAt: Date;

    constructor(userId: string, plan: string, status: string, startDate: Date, endDate: Date) {
        this.id = uuidv4();
        this.userId = userId;
        this.plan = plan;
        this.status = status;
        this.startDate = startDate;
        this.endDate = endDate;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
}
