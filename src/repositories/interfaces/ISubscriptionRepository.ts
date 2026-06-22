import { Subscription } from '../../models/subscription';

export interface ISubscriptionRepository {
    save(subscription: Subscription): Promise<Subscription>;
    findById(id: string): Promise<Subscription | undefined>;
    findByUserId(userId: string): Promise<Subscription | undefined>;
    findAll(): Promise<Subscription[]>;
    update(subscription: Subscription): Promise<Subscription>;
    delete(id: string): Promise<boolean>;
}