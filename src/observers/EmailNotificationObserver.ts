import { IObserver, IPaymentEvent } from './interfaces/IObserver';
import { NotificationFactory, NotificationType } from '../factories/NotificationFactory';
import { DatabaseConnection } from '../config/DatabaseConnection';

export class EmailNotificationObserver implements IObserver {
    private db: DatabaseConnection;

    constructor() {
        this.db = DatabaseConnection.getInstance();
    }

    async update(event: IPaymentEvent): Promise<void> {
        const user = this.db.findUserById(event.userId);
        if (!user) {
            console.error(`User ${event.userId} not found`);
            return;
        }

        const notifier = NotificationFactory.createNotifier(NotificationType.EMAIL);
        await notifier.send(
            user.email,
            'Payment Confirmation',
            `Your payment of $${event.amount} has been processed successfully. Invoice ID: ${event.subscriptionId}`
        );
    }
}