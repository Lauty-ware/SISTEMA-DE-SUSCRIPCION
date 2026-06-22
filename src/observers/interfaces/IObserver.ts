import { User } from '../../models/user';
import { Subscription } from '../../models/subscription';

export interface IPaymentEvent {
    userId: string;
    subscriptionId: string;
    amount: number;
    timestamp: Date;
}

export interface IObserver {
    update(event: IPaymentEvent): Promise<void>;
}