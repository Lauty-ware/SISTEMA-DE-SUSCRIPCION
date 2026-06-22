import { PlanType } from '../models/subscription';

export interface IPlan {
    type: PlanType;
    price: number;
    features: string[];
}

export class FreePlan implements IPlan {
    type: PlanType = PlanType.FREE;
    price: number = 0;
    features: string[] = ['Basic features', 'Limited access'];
}

export class PremiumPlan implements IPlan {
    type: PlanType = PlanType.PREMIUM;
    price: number = 29.99;
    features: string[] = ['All features', 'Premium support', 'Early access'];
}

export class ProPlan implements IPlan {
    type: PlanType = PlanType.PRO;
    price: number = 49.99;
    features: string[] = ['All features', 'Priority support', 'API access', 'Custom branding'];
}

export class PlanFactory {
    static createPlan(type: PlanType): IPlan {
        switch (type) {
            case PlanType.FREE:
                return new FreePlan();
            case PlanType.PREMIUM:
                return new PremiumPlan();
            case PlanType.PRO:
                return new ProPlan();
            default:
                throw new Error(`Unsupported plan type: ${type}`);
        }
    }

    static getPlanPrice(type: PlanType): number {
        const plan = this.createPlan(type);
        return plan.price;
    }
}