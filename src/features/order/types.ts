import type { PaymentStatus, ProcessingStatus } from './statuses.ts';
export type { PaymentStatus, ProcessingStatus } from './statuses.ts';

export interface Payer {
    name: string;
    inn: string;
    kpp: string;
    address: string;
    email: string;
    isFictional: boolean;
    note: string;
}

export interface Invoice {
    number: string;
    filename: string;
    url: string;
    isTraining: boolean;
}

interface ItemBase {
    id: number;
    clientName: string;
    quantity: number;
    unit: string;
}

export interface MatchedOrderItem extends ItemBase {
    status: 'matched';
    supplierName: string;
    supplierSku: string;
    unitPriceKopecks: number;
    lineTotalKopecks: number;
    shippingEta: string | null;
}

export interface PendingOrderItem extends ItemBase {
    status: 'pending';
    supplierName: null;
    supplierSku: null;
    unitPriceKopecks: null;
    lineTotalKopecks: null;
    shippingEta: null;
}

export type OrderItem = MatchedOrderItem | PendingOrderItem;

export interface Order {
    number: string;
    processingStatus: ProcessingStatus;
    paymentStatus: PaymentStatus;
    payer: Payer;
    invoice: Invoice | null;
    items: OrderItem[];
}

export interface OrderSummary {
    totalCount: number;
    processedCount: number;
    pendingCount: number;
    /** null means no priced items; zero is a known amount. */
    totalKopecks: number | null;
    isPreliminary: boolean;
}
