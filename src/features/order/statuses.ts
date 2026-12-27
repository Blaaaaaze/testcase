export const processingSteps = [
    'received',
    'matching',
    'proposal_ready',
    'confirmed',
] as const;

export type ProcessingStatus = (typeof processingSteps)[number];

export const processingStatusLabels: Record<ProcessingStatus, string> = {
    received: 'Заявка получена',
    matching: 'Подбираем товары',
    proposal_ready: 'Предложение готово',
    confirmed: 'Заказ подтверждён',
};

export const paymentStatusLabels = {
    not_invoiced: 'Счёт ещё не выставлен',
    unpaid: 'Ожидает оплаты',
    paid: 'Оплачен',
};

export type PaymentStatus = keyof typeof paymentStatusLabels;
