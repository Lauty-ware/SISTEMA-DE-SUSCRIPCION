// Interfaz para notificadores
export interface INotifier {
    send(to: string, subject: string, message: string): Promise<void>;
}

// Implementaciones concretas
export class EmailNotifier implements INotifier {
    async send(to: string, subject: string, message: string): Promise<void> {
        console.log(`📧 Email sent to ${to}`);
        console.log(`   Subject: ${subject}`);
        console.log(`   Message: ${message}`);
        console.log('   ✅ Email delivered successfully');
    }
}

export class SMSNotifier implements INotifier {
    async send(to: string, subject: string, message: string): Promise<void> {
        console.log(`📱 SMS sent to ${to}`);
        console.log(`   Message: ${message}`);
        console.log('   ✅ SMS delivered successfully');
    }
}

export class PushNotifier implements INotifier {
    async send(to: string, subject: string, message: string): Promise<void> {
        console.log(`🔔 Push notification sent to ${to}`);
        console.log(`   Title: ${subject}`);
        console.log(`   Message: ${message}`);
        console.log('   ✅ Push notification delivered successfully');
    }
}

// Factory
export enum NotificationType {
    EMAIL = 'EMAIL',
    SMS = 'SMS',
    PUSH = 'PUSH'
}

export class NotificationFactory {
    static createNotifier(type: NotificationType): INotifier {
        switch (type) {
            case NotificationType.EMAIL:
                return new EmailNotifier();
            case NotificationType.SMS:
                return new SMSNotifier();
            case NotificationType.PUSH:
                return new PushNotifier();
            default:
                throw new Error(`Unsupported notification type: ${type}`);
        }
    }
}