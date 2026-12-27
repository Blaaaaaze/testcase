import { trainingOrder } from './data/order.ts';
import type {
    DemoScenario,
    DemoScenarioId,
    Order,
    OrderItem,
    PendingOrderItem,
} from './types.ts';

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

function createCompleteOrder(): Order {
    const order = structuredClone(trainingOrder);
    order.items = order.items.map((item): OrderItem => {
        if (item.status === 'matched') return item;

        // Invented offer used only in explicitly labelled demo scenarios.
        const unitPriceKopecks = 150000;
        return {
            ...item,
            status: 'matched',
            supplierName: 'Тройник ПВХ DN160/110, 45° (демо-предложение)',
            supplierSku: 'SYNTHETIC-010',
            unitPriceKopecks,
            lineTotalKopecks: item.quantity * unitPriceKopecks,
            shippingEta: '5–7 рабочих дней после оплаты',
        };
    });
    // The supplied PDF belongs to the original 9-item offer only.
    order.invoice = null;
    order.paymentStatus = 'not_invoiced';
    return order;
}

/** Returns fresh data so editing a scenario cannot change another scenario. */
export function createDemoScenario(id: DemoScenarioId): DemoScenario {
    switch (id) {
        case 'received': {
            const order = structuredClone(trainingOrder);
            order.processingStatus = 'received';
            order.paymentStatus = 'not_invoiced';
            order.invoice = null;
            order.items = order.items.map(toPending);
            order.processingNote =
                'Заявка получена. Менеджер приступит к подбору товаров. От вас пока ничего не требуется.';
            return {
                id,
                label: 'Заявка получена',
                description: 'Демо: исходный состав заявки до начала подбора.',
                usesSyntheticData: true,
                order,
            };
        }
        case 'matching':
            return {
                id,
                label: 'Подбираем товары',
                description:
                    'Исходные учебные данные: 9 из 10 позиций, 131 786 ₽. Счёт относится к подобранным позициям.',
                usesSyntheticData: false,
                order: structuredClone(trainingOrder),
            };
        case 'proposal_ready': {
            const order = createCompleteOrder();
            order.processingStatus = 'proposal_ready';
            order.processingNote =
                'Предложение готово. Проверьте товары и условия и подтвердите заказ. Десятая позиция добавлена для демонстрации.';
            return {
                id,
                label: 'Предложение готово',
                description:
                    'Демо: 10 из 10 позиций, 137 786 ₽. Цена десятой позиции вымышлена; новый счёт ещё не выставлен.',
                usesSyntheticData: true,
                order,
            };
        }
        case 'confirmed': {
            const order = createCompleteOrder();
            order.processingStatus = 'confirmed';
            order.processingNote =
                'Заказ подтверждён. Менеджер готовит счёт на согласованный состав. Десятая позиция добавлена для демонстрации.';
            return {
                id,
                label: 'Заказ подтверждён',
                description:
                    'Демо: состав согласован, оплата ещё не запрошена. Подтверждение заказа не означает оплату.',
                usesSyntheticData: true,
                order,
            };
        }
        case 'paid': {
            const order = structuredClone(trainingOrder);
            order.paymentStatus = 'paid';
            order.processingNote =
                'Демо: счёт за 9 подобранных позиций оплачен. Оставшаяся позиция по-прежнему ожидает подбора.';
            return {
                id,
                label: 'Оплачен счёт за 9 позиций',
                description:
                    'Демо оплаты: статус обработки остаётся «Подбираем товары». Факт оплаты вымышленный.',
                usesSyntheticData: true,
                order,
            };
        }
    }
}

export const demoScenarioIds: readonly DemoScenarioId[] = [
    'received',
    'matching',
    'proposal_ready',
    'confirmed',
    'paid',
];
