import type { Payer } from '../../features/order/types.ts';
import styles from './Buyer.module.css';

interface BuyerProps {
    payer: Payer;
}

export function Buyer({ payer }: BuyerProps) {
    return (
        <section className={styles.buyer} aria-label="Покупатель и плательщик">
            <p className={styles['buyer__label']}>Покупатель и плательщик</p>
            <h2 className={styles['buyer__name']}>{payer.name}</h2>
            <details className={styles['buyer__details']}>
                <summary className={styles['buyer__summary']}>
                    Реквизиты
                    <svg
                        className={styles['buyer__chevron']}
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="m4 6 4 4 4-4"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                    </svg>
                </summary>
                <dl className={styles['buyer__fields']}>
                    <div className={styles['buyer__field']}>
                        <dt className={styles['buyer__term']}>ИНН</dt>
                        <dd className={styles['buyer__value']}>{payer.inn}</dd>
                    </div>
                    <div className={styles['buyer__field']}>
                        <dt className={styles['buyer__term']}>КПП</dt>
                        <dd className={styles['buyer__value']}>{payer.kpp}</dd>
                    </div>
                    <div className={styles['buyer__field']}>
                        <dt className={styles['buyer__term']}>Адрес</dt>
                        <dd className={styles['buyer__value']}>
                            {payer.address}
                        </dd>
                    </div>
                    <div className={styles['buyer__field']}>
                        <dt className={styles['buyer__term']}>
                            Электронная почта
                        </dt>
                        <dd className={styles['buyer__value']}>
                            <a
                                className={styles['buyer__email']}
                                href={`mailto:${payer.email}`}
                            >
                                {payer.email}
                            </a>
                        </dd>
                    </div>
                </dl>
                {payer.isFictional && (
                    <p className={styles['buyer__note']}>{payer.note}</p>
                )}
            </details>
        </section>
    );
}
