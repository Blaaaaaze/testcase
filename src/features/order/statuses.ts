import type { PaymentStatus, ProcessingStatus } from './types.ts';

export const processingSteps: readonly ProcessingStatus[] = [
    'received',
    'matching',
    'proposal_ready',
    'confirmed',
];

export const processingStatusLabels: Record<ProcessingStatus, string> = {
    received: 'Заявка получена',
    matching: 'Подбираем товары',
    proposal_ready: 'Предложение готово',
    confirmed: 'Заказ подтверждён',
};

export const paymentStatusLabels: Record<PaymentStatus, string> = {
    not_invoiced: 'Счёт ещё не выставлен',
    unpaid: 'Ожидает оплаты',
    paid: 'Оплачен',
};
