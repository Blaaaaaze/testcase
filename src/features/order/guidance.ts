import { calculateOrderSummary } from './calculations.ts';
import type { Order } from './types.ts';

const noAction = 'Сейчас от вас ничего не требуется.';

export interface OrderGuidance {
    title: string;
    description: string;
    nextAction: string;
    actionRequired: boolean;
}

export function getOrderGuidance(
    order: Order,
    summary = calculateOrderSummary(order.items),
): OrderGuidance {
    switch (order.processingStatus) {
        case 'received':
            return {
                title: 'Заявка принята в работу',
                description:
                    'Менеджер проверит состав заявки и подберёт предложения поставщиков.',
                nextAction: `${noAction} Дождитесь подбора товаров.`,
                actionRequired: false,
            };
        case 'matching': {
            const { processedCount, totalCount, pendingCount } = summary;
            const progress =
                pendingCount === 1
                    ? 'Уточняем предложение по оставшейся позиции.'
                    : pendingCount > 1
                      ? `Ожидают подбора: ${pendingCount}. Менеджер уточняет предложения поставщиков.`
                      : 'Менеджер проверяет подобранные товары и условия предложения.';
            return {
                title: `Подобрано: ${processedCount} из ${totalCount}`,
                description:
                    order.paymentStatus === 'paid'
                        ? `${progress} Оплата выставленного счёта получена; подбор продолжается.`
                        : progress,
                nextAction: `${noAction} После завершения подбора проверьте предложение.`,
                actionRequired: false,
            };
        }
        case 'proposal_ready':
            return {
                title: 'Предложение готово к согласованию',
                description:
                    'Проверьте количество, цены и сроки отгрузки по подобранным позициям.',
                nextAction:
                    'Сообщите менеджеру о согласии или необходимых изменениях.',
                actionRequired: true,
            };
        case 'confirmed': {
            const title = 'Состав заказа согласован';
            if (order.invoice && order.paymentStatus === 'unpaid') {
                return {
                    title,
                    description: 'Счёт на согласованные товары выставлен.',
                    nextAction: 'Проверьте состав и сумму выставленного счёта.',
                    actionRequired: true,
                };
            }
            return {
                title,
                description:
                    order.paymentStatus === 'paid'
                        ? 'Оплата получена. Заказ передан в исполнение.'
                        : 'Менеджер готовит счёт на согласованные товары.',
                nextAction:
                    order.paymentStatus === 'paid'
                        ? `${noAction} Дождитесь информации об отгрузке.`
                        : `${noAction} Дождитесь счёта от менеджера.`,
                actionRequired: false,
            };
        }
    }
}
