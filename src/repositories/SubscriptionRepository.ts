import { Subscription } from '../models/subscription';
import { ISubscriptionRepository } from './interfaces/ISubscriptionRepository';
import { DatabaseConnection } from '../config/DatabaseConnection';

export class SubscriptionRepository implements ISubscriptionRepository {
    private db: DatabaseConnection;

    constructor() {
        this.db = DatabaseConnection.getInstance();
    }

    async save(subscription: Subscription): Promise<Subscription> {
        this.db.saveSubscription(subscription);
        return subscription;
    }

    async findById(id: string): Promise<Subscription | undefined> {
        return this.db.findSubscriptionById(id);
    }

    async findByUserId(userId: string): Promise<Subscription | undefined> {
        return this.db.findSubscriptionByUserId(userId);
    }

    async findAll(): Promise<Subscription[]> {
        return this.db.getAllSubscriptions();
    }

    async update(subscription: Subscription): Promise<Subscription> {
        this.db.updateSubscription(subscription);
        return subscription;
    }

    async delete(id: string): Promise<boolean> {
        // Implementación simplificada
        return true;
    }
}