import { useId } from 'react';
import { paymentStatusLabels } from '../../features/order/statuses.ts';
import { getInvoiceState } from '../../features/order/invoice.ts';
import type {
    Invoice as InvoiceData,
    PaymentStatus,
    ProcessingStatus,
} from '../../features/order/types.ts';
import styles from './Invoice.module.css';

interface InvoiceProps {
    invoice: InvoiceData | null;
    paymentStatus: PaymentStatus;
    processingStatus: ProcessingStatus;
}

export function Invoice({
    invoice,
    paymentStatus,
    processingStatus,
}: InvoiceProps) {
    const titleId = useId();
    const noteId = useId();
    const state = getInvoiceState({ invoice, paymentStatus, processingStatus });

    return (
        <section className={styles.invoice} aria-labelledby={titleId}>
            <div className={styles['invoice__heading']}>
                <h2 id={titleId} className={styles['invoice__title']}>
                    Счёт
                </h2>
                <span
                    className={`${styles['invoice__status']} ${state === 'available' && paymentStatus === 'unpaid' ? styles['invoice__status--unpaid'] : ''}`}
                >
                    {state === 'available'
                        ? paymentStatusLabels[paymentStatus]
                        : state === 'proposal_pending'
                          ? 'Готовится'
                          : 'Ещё не выставлен'}
                </span>
            </div>
            {state === 'available' && invoice ? (
                <>
                    <p className={styles['invoice__number']}>
                        № {invoice.number}
                    </p>
                    <a
                        className={styles['invoice__download']}
                        href={`${import.meta.env.BASE_URL}${invoice.url.replace(/^\/+/, '')}`}
                        download={invoice.filename}
                        aria-describedby={
                            invoice.isTraining ? noteId : undefined
                        }
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        Скачать счёт
                        <span className={styles['invoice__format']}>PDF</span>
                    </a>
                    {invoice.isTraining && (
                        <p id={noteId} className={styles['invoice__note']}>
                            Учебный счёт. Не предназначен для оплаты.
                        </p>
                    )}
                </>
            ) : (
                <p className={styles['invoice__note']}>
                    {state === 'proposal_pending'
                        ? 'Счёт появится после подготовки предложения'
                        : 'Предложение готово. Менеджер готовит счёт.'}
                </p>
            )}
        </section>
    );
}
