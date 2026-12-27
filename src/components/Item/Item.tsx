import { useId } from 'react';
import type { OrderItem } from '../../features/order/types.ts';
import { formatMoney } from '../../shared/lib/formatMoney.ts';
import styles from './Item.module.css';

interface ItemProps {
    item: OrderItem;
}

export function Item({ item }: ItemProps) {
    const titleId = useId();
    const matched = item.status === 'matched';

    return (
        <article className={styles.item} aria-labelledby={titleId}>
            <div className={styles['item__names']}>
                <p className={styles['item__caption']}>
                    <span className={styles['item__number']}>
                        {String(item.id).padStart(2, '0')}
                    </span>
                    {matched ? (
                        `Артикул: ${item.supplierSku}`
                    ) : (
                        <span className={styles['item__pending']}>
                            Подбираем товар
                        </span>
                    )}
                </p>
                <h3 id={titleId} className={styles['item__name']}>
                    {matched ? item.supplierName : item.clientName}
                </h3>
                {matched && (
                    <p className={styles['item__reference']}>
                        По вашему запросу: {item.clientName}
                    </p>
                )}
            </div>
            <div className={styles['item__conditions']}>
                <dl className={styles['item__figures']}>
                    <div className={styles['item__figure']}>
                        <dt className={styles['item__caption']}>Количество</dt>
                        <dd className={styles['item__value']}>
                            {item.quantity} {item.unit}
                        </dd>
                    </div>
                    <div className={styles['item__figure']}>
                        <dt className={styles['item__caption']}>
                            Цена за {item.unit}
                        </dt>
                        <dd className={styles['item__value']}>
                            {matched
                                ? formatMoney(item.unitPriceKopecks)
                                : 'Уточняется'}
                        </dd>
                    </div>
                    <div
                        className={`${styles['item__figure']} ${styles['item__figure--total']}`}
                    >
                        <dt className={styles['item__caption']}>Сумма</dt>
                        <dd
                            className={`${styles['item__value']} ${matched ? styles['item__value--total'] : styles['item__value--unknown']}`}
                        >
                            {matched
                                ? formatMoney(item.lineTotalKopecks)
                                : 'Не рассчитана'}
                        </dd>
                    </div>
                </dl>
                <p className={styles['item__shipping']}>
                    <span className={styles['item__shipping-label']}>
                        Отгрузка
                    </span>
                    {item.shippingEta ?? 'Срок уточняется'}
                </p>
            </div>
        </article>
    );
}
