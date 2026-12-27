import type { OrderItem, OrderSummary } from './types.ts';

export function calculateOrderSummary(
    items: readonly OrderItem[],
): OrderSummary {
    let processedCount = 0;
    let totalKopecks = 0;
    for (const item of items) {
        if (item.status !== 'matched') continue;
        processedCount++;
        totalKopecks += item.lineTotalKopecks;
    }
    const pendingCount = items.length - processedCount;

    return {
        totalCount: items.length,
        processedCount,
        pendingCount,
        totalKopecks: processedCount ? totalKopecks : null,
        isPreliminary: pendingCount > 0,
    };
}
