import { User } from '../models/user';
import { Subscription } from '../models/subscription';
import { Invoice } from '../models/invoice';

export class DatabaseConnection {
    private static instance: DatabaseConnection;
    private users: User[] = [];
    private subscriptions: Subscription[] = [];
    private invoices: Invoice[] = [];

    private constructor() {
        console.log('Database connection established');
    }

    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }

    // Users
    saveUser(user: User): void {
        this.users.push(user);
    }

    findUserById(id: string): User | undefined {
        return this.users.find(user => user.id === id);
    }

    findUserByEmail(email: string): User | undefined {
        return this.users.find(user => user.email === email);
    }

    getAllUsers(): User[] {
        return [...this.users];
    }

    // Subscriptions
    saveSubscription(subscription: Subscription): void {
        this.subscriptions.push(subscription);
    }

    findSubscriptionById(id: string): Subscription | undefined {
        return this.subscriptions.find(sub => sub.id === id);
    }

    findSubscriptionByUserId(userId: string): Subscription | undefined {
        return this.subscriptions.find(sub => sub.userId === userId);
    }

    getAllSubscriptions(): Subscription[] {
        return [...this.subscriptions];
    }

    updateSubscription(subscription: Subscription): void {
        const index = this.subscriptions.findIndex(sub => sub.id === subscription.id);
        if (index !== -1) {
            this.subscriptions[index] = subscription;
        }
    }

    // Invoices
    saveInvoice(invoice: Invoice): void {
        this.invoices.push(invoice);
    }

    getInvoicesByUserId(userId: string): Invoice[] {
        return this.invoices.filter(inv => inv.userId === userId);
    }

    getAllInvoices(): Invoice[] {
        return [...this.invoices];
    }

    clear(): void {
        this.users = [];
        this.subscriptions = [];
        this.invoices = [];
    }
}