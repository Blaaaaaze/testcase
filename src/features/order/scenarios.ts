import { trainingOrder } from './data/order.ts';
import { processingSteps } from './statuses.ts';
import type { Order, OrderItem, PendingOrderItem } from './types.ts';

export const demoScenarioIds = [...processingSteps, 'paid'] as const;
export type DemoScenarioId = (typeof demoScenarioIds)[number];
export const defaultScenarioId: DemoScenarioId = 'matching';

function toPending(item: OrderItem): PendingOrderItem {
    return {
        id: item.id,
        clientName: item.clientName,
        quantity: item.quantity,
        unit: item.unit,
        status: 'pending',
        supplierName: null,
        supplierSku: null,
        unitPriceKopecks: null,
        lineTotalKopecks: null,
        shippingEta: null,
    };
}

export function createDemoScenario(id: DemoScenarioId): Order {
    if (id === 'received') {
        return {
            ...trainingOrder,
            payer: { ...trainingOrder.payer },
            processingStatus: id,
            paymentStatus: 'not_invoiced',
            invoice: null,
            items: trainingOrder.items.map(toPending),
        };
    }

    const order = structuredClone(trainingOrder);
    order.processingStatus = id === 'paid' ? 'confirmed' : id;
    if (id === 'paid') order.paymentStatus = 'paid';
    return order;
}
