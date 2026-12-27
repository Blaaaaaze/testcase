import type { Order } from './types.ts';

export type InvoiceState = 'proposal_pending' | 'invoice_pending' | 'available';

export function getInvoiceState(
    order: Pick<Order, 'processingStatus' | 'paymentStatus' | 'invoice'>,
): InvoiceState {
    if (
        order.processingStatus !== 'proposal_ready' &&
        order.processingStatus !== 'confirmed'
    ) {
        return 'proposal_pending';
    }

    if (!order.invoice || order.paymentStatus === 'not_invoiced') {
        return 'invoice_pending';
    }

    return 'available';
}
