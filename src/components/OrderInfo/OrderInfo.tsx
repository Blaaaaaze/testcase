import { useId } from 'react';
import type { OrderGuidance } from '../../features/order/guidance.ts';
import styles from './OrderInfo.module.css';

interface OrderInfoProps {
    guidance: OrderGuidance;
}

export function OrderInfo({ guidance }: OrderInfoProps) {
    const titleId = useId();

    return (
        <section className={styles['order-info']} aria-labelledby={titleId}>
            <div className={styles['order-info__progress']}>
                <h2 id={titleId} className={styles['order-info__title']}>
                    {guidance.title}
                </h2>
                <p className={styles['order-info__description']}>
                    {guidance.description}
                </p>
            </div>
            <div className={styles['order-info__action']}>
                <h3
                    className={`${styles['order-info__label']} ${guidance.actionRequired ? styles['order-info__label--required'] : ''}`}
                >
                    {guidance.actionRequired
                        ? 'Ваш следующий шаг'
                        : 'Что дальше'}
                </h3>
                <p className={styles['order-info__instruction']}>
                    {guidance.nextAction}
                </p>
            </div>
        </section>
    );
}
