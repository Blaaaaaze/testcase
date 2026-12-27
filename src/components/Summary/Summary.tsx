import { useId } from 'react';
import { calculateOrderSummary } from '../../features/order/calculations.ts';
import type { OrderItem } from '../../features/order/types.ts';
import { formatMoney } from '../../shared/lib/formatMoney.ts';
import styles from './Summary.module.css';

interface SummaryProps {
    items: readonly OrderItem[];
}

export function Summary({ items }: SummaryProps) {
    const titleId = useId();
    const summary = calculateOrderSummary(items);

    return (
        <section className={styles.summary} aria-labelledby={titleId}>
            <h2 id={titleId} className={styles['summary__title']}>
                {summary.isPreliminary ? 'Предварительный итог' : 'Итого'}
            </h2>
            <p className={styles['summary__amount']}>
                {summary.totalKopecks === null
                    ? 'Стоимость уточняется'
                    : formatMoney(summary.totalKopecks)}
            </p>
            <p className={styles['summary__count']}>
                Оценено позиций: {summary.processedCount} из{' '}
                {summary.totalCount}
            </p>
            {summary.isPreliminary && (
                <p className={styles['summary__note']}>
                    {summary.pendingCount === 1
                        ? 'Оставшаяся позиция пока не включена в итог.'
                        : `Не включены в итог позиции в подборе: ${summary.pendingCount}.`}{' '}
                    После подбора сумма может измениться.
                </p>
            )}
        </section>
    );
}
