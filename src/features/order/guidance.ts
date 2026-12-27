import { calculateOrderSummary } from './calculations.ts';
import type { Order } from './types.ts';

export interface OrderGuidance {
    title: string;
    description: string;
    nextAction: string;
    actionRequired: boolean;
}

export function getOrderGuidance(order: Order): OrderGuidance {
    switch (order.processingStatus) {
        case 'received':
            return {
                title: 'Заявка принята в работу',
                description:
                    'Менеджер проверит состав заявки и подберёт предложения поставщиков.',
                nextAction:
                    'Сейчас от вас ничего не требуется. Дождитесь подбора товаров.',
                actionRequired: false,
            };
        case 'matching': {
            const { processedCount, totalCount, pendingCount } =
                calculateOrderSummary(order.items);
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
                nextAction:
                    'Сейчас от вас ничего не требуется. После завершения подбора проверьте предложение.',
                actionRequired: false,
            };
        }
        case 'proposal_ready':
            return {
                title: 'Предложение готово к согласованию',
                description:
                    'Товары подобраны. Можно проверить предложенные замены, количество, цены и сроки отгрузки.',
                nextAction:
                    'Проверьте предложение и сообщите менеджеру о согласии или необходимых изменениях.',
                actionRequired: true,
            };
        case 'confirmed':
            if (order.invoice && order.paymentStatus === 'unpaid') {
                return {
                    title: 'Состав заказа согласован',
                    description: 'Счёт на согласованные товары выставлен.',
                    nextAction:
                        'Проверьте счёт. Следующий шаг — оплата по согласованным условиям.',
                    actionRequired: true,
                };
            }
            return {
                title: 'Состав заказа согласован',
                description:
                    order.paymentStatus === 'paid'
                        ? 'Оплата получена. Заказ передан в исполнение.'
                        : 'Менеджер готовит счёт на согласованные товары.',
                nextAction:
                    order.paymentStatus === 'paid'
                        ? 'Сейчас от вас ничего не требуется. Дождитесь информации об отгрузке.'
                        : 'Сейчас от вас ничего не требуется. Дождитесь счёта от менеджера.',
                actionRequired: false,
            };
    }
}
