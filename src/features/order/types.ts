export type ProcessingStatus =
    'received' | 'matching' | 'proposal_ready' | 'confirmed';

export type PaymentStatus = 'not_invoiced' | 'unpaid' | 'paid';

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
    note: string;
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
    currency: 'RUB';
    payer: Payer;
    invoice: Invoice | null;
    items: OrderItem[];
    processingNote: string;
}

export interface OrderSummary {
    totalCount: number;
    processedCount: number;
    pendingCount: number;
    /** null means no priced items; zero is a known amount. */
    totalKopecks: number | null;
    isPreliminary: boolean;
}

export type DemoScenarioId = ProcessingStatus | 'paid';

export interface DemoScenario {
    id: DemoScenarioId;
    label: string;
    description: string;
    usesSyntheticData: boolean;
    order: Order;
}
