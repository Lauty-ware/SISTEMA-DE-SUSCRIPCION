import { IObserver, IPaymentEvent } from './interfaces/IObserver';

export class MetricsServiceObserver implements IObserver {
    private totalRevenue: number = 0;
    private totalTransactions: number = 0;

    async update(event: IPaymentEvent): Promise<void> {
        this.totalRevenue += event.amount;
        this.totalTransactions++;

        console.log('📊 Metrics updated:');
        console.log(`   Total Revenue: $${this.totalRevenue.toFixed(2)}`);
        console.log(`   Total Transactions: ${this.totalTransactions}`);
        console.log(`   Average Transaction: $${(this.totalRevenue / this.totalTransactions).toFixed(2)}`);
    }

    getMetrics() {
        return {
            totalRevenue: this.totalRevenue,
            totalTransactions: this.totalTransactions,
            averageTransaction: this.totalRevenue / this.totalTransactions
        };
    }
}