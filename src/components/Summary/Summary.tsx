import { useId } from 'react';
import type { OrderSummary } from '../../features/order/types.ts';
import { formatMoney } from '../../shared/lib/formatMoney.ts';
import styles from './Summary.module.css';

interface SummaryProps {
    issued: boolean;
    summary: OrderSummary;
}

export function Summary({ summary, issued }: SummaryProps) {
    const titleId = useId();

    return (
        <section className={styles.summary} aria-labelledby={titleId}>
            <h2 id={titleId} className={styles['summary__title']}>
                {issued
                    ? 'Итого по счёту'
                    : summary.isPreliminary
                      ? 'Предварительный итог'
                      : 'Итого'}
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
                    {issued
                        ? 'По оставшимся позициям подготовим отдельное предложение.'
                        : summary.pendingCount === 1
                          ? 'Оставшаяся позиция пока не включена в итог.'
                          : `Не включены в итог позиции в подборе: ${summary.pendingCount}.`}{' '}
                    {!issued && 'После подбора сумма может измениться.'}
                </p>
            )}
        </section>
    );
}
