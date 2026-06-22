import { IObserver, IPaymentEvent } from './interfaces/IObserver';
import { DatabaseConnection } from '../config/DatabaseConnection';
import { SubscriptionStatus } from '../models/subscription';

export class AccessControlObserver implements IObserver {
    private db: DatabaseConnection;

    constructor() {
        this.db = DatabaseConnection.getInstance();
    }

    async update(event: IPaymentEvent): Promise<void> {
        const subscription = this.db.findSubscriptionById(event.subscriptionId);
        if (subscription) {
            subscription.status = SubscriptionStatus.ACTIVE;
            subscription.lastPaymentDate = new Date();
            subscription.endDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
            this.db.updateSubscription(subscription);
            
            console.log(`🔓 Premium access activated for user ${event.userId}`);
            console.log(`   Plan: ${subscription.planType}`);
            console.log(`   Valid until: ${subscription.endDate.toLocaleDateString()}`);
        }
    }
}