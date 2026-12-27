import { useId, useState } from 'react';
import { calculateOrderSummary } from '../../features/order/calculations.ts';
import type { OrderItem } from '../../features/order/types.ts';
import { Item } from '../Item/Item.tsx';
import styles from './Items.module.css';

type Filter = 'all' | OrderItem['status'];

interface ItemsProps {
    items: readonly OrderItem[];
}

export function Items({ items }: ItemsProps) {
    const [filter, setFilter] = useState<Filter>('all');
    const titleId = useId();
    const listId = useId();
    const summary = calculateOrderSummary(items);
    const filters: { id: Filter; label: string; count: number }[] = [
        { id: 'all', label: 'Все', count: summary.totalCount },
        { id: 'matched', label: 'Подобраны', count: summary.processedCount },
        { id: 'pending', label: 'В подборе', count: summary.pendingCount },
    ];
    const visibleItems = items.filter(
        (item) => filter === 'all' || item.status === filter,
    );

    return (
        <section className={styles.items} aria-labelledby={titleId}>
            <header className={styles['items__header']}>
                <h2 id={titleId} className={styles['items__title']}>
                    Товары{' '}
                    <span className={styles['items__count']}>
                        {items.length}
                    </span>
                </h2>
                <div
                    className={styles['items__filters']}
                    role="group"
                    aria-label="Показать товары"
                >
                    {filters.map(({ id, label, count }) => (
                        <button
                            key={id}
                            type="button"
                            className={styles['items__filter']}
                            aria-pressed={filter === id}
                            aria-controls={listId}
                            onClick={() => setFilter(id)}
                        >
                            {label}{' '}
                            <span className={styles['items__filter-count']}>
                                {count}
                            </span>
                        </button>
                    ))}
                </div>
            </header>
            <p className={styles['items__result']} role="status">
                Показано: {visibleItems.length} из {items.length}
            </p>
            <ul id={listId} className={styles['items__list']}>
                {visibleItems.map((item) => (
                    <li key={item.id} className={styles['items__row']}>
                        <Item item={item} />
                    </li>
                ))}
            </ul>
            {visibleItems.length === 0 && (
                <p className={styles['items__empty']}>
                    {filter === 'pending'
                        ? 'Все товары подобраны.'
                        : filter === 'matched'
                          ? 'Подобранных товаров пока нет.'
                          : 'В заявке пока нет товаров.'}
                </p>
            )}
        </section>
    );
}
