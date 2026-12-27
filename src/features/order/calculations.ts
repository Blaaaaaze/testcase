import type { OrderItem, OrderSummary } from './types.ts';

export function calculateOrderSummary(
    items: readonly OrderItem[],
): OrderSummary {
    const matched = items.filter((item) => item.status === 'matched');
    const pendingCount = items.length - matched.length;

    return {
        totalCount: items.length,
        processedCount: matched.length,
        pendingCount,
        totalKopecks:
            matched.length === 0
                ? null
                : matched.reduce((sum, item) => sum + item.lineTotalKopecks, 0),
        isPreliminary: pendingCount > 0,
    };
}
