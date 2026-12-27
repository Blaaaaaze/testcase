import source from './order.json' with { type: 'json' };
import { calculateOrderSummary } from '../calculations.ts';
import type { Order, OrderItem } from '../types.ts';

// Narrow JSON's string statuses without an unchecked type assertion.
const items: OrderItem[] = source.items.map((item): OrderItem => {
    if (item.status === 'pending') {
        if (
            item.supplierName !== null ||
            item.supplierSku !== null ||
            item.unitPriceKopecks !== null ||
            item.lineTotalKopecks !== null ||
            item.shippingEta !== null
        ) {
            throw new Error(`Pending item ${item.id} contains offer data`);
        }

        return {
            ...item,
            status: 'pending',
            supplierName: null,
            supplierSku: null,
            unitPriceKopecks: null,
            lineTotalKopecks: null,
            shippingEta: null,
        };
    }

    if (
        item.status !== 'matched' ||
        typeof item.supplierName !== 'string' ||
        typeof item.supplierSku !== 'string' ||
        !Number.isSafeInteger(item.unitPriceKopecks) ||
        !Number.isSafeInteger(item.lineTotalKopecks) ||
        item.unitPriceKopecks === null ||
        item.lineTotalKopecks === null ||
        item.unitPriceKopecks < 0 ||
        item.lineTotalKopecks !== item.quantity * item.unitPriceKopecks
    ) {
        throw new Error(`Invalid offer for item ${item.id}`);
    }

    return { ...item, status: 'matched' };
});

if (source.currency !== 'RUB' || source.paymentStatus !== 'unpaid') {
    throw new Error('Unexpected currency or payment status in training data');
}

const summary = calculateOrderSummary(items);
if (
    summary.totalCount !== source.totalCount ||
    summary.processedCount !== source.processedCount ||
    summary.totalKopecks !== source.totalKopecks
) {
    throw new Error('Training order totals do not match its items');
}

export const trainingOrder: Order = {
    number: source.number,
    processingStatus: 'matching',
    paymentStatus: source.paymentStatus,
    payer: {
        name: source.payer.name,
        inn: source.payer.inn,
        kpp: source.payer.kpp,
        address: source.payer.address,
        email: source.payer.email,
    },
    invoice: {
        number: source.invoice.number,
        filename: source.invoice.filename,
        url: source.invoice.url,
    },
    items,
};
