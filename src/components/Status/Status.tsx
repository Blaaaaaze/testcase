import {
    processingStatusLabels,
    processingSteps,
} from '../../features/order/statuses.ts';
import type { ProcessingStatus } from '../../features/order/types.ts';
import styles from './Status.module.css';

interface StatusProps {
    current: ProcessingStatus;
}

export function Status({ current }: StatusProps) {
    const currentIndex = processingSteps.indexOf(current);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useId();
    const dialogId = useId();

    useEffect(() => {
        const desktop = window.matchMedia('(min-width: 768px)');
        const closeOnDesktop = () => {
            if (desktop.matches) dialogRef.current?.close();
        };
        desktop.addEventListener('change', closeOnDesktop);
        return () => desktop.removeEventListener('change', closeOnDesktop);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    const steps = (
        <ol className={styles['status__steps']}>
            {processingSteps.map((step, index) => {
                const completed = index < currentIndex;
                const active = step === current;
                const modifier = completed
                    ? 'status__step--completed'
                    : active
                      ? 'status__step--current'
                      : 'status__step--upcoming';

                return (
                    <li
                        key={step}
                        className={`${styles['status__step']} ${styles[modifier]}`}
                        aria-current={active ? 'step' : undefined}
                    >
                        <span
                            className={styles['status__marker']}
                            aria-hidden="true"
                        >
                            {completed ? '✓' : index + 1}
                        </span>
                        <div className={styles['status__text']}>
                            <span className={styles['status__label']}>
                                {processingStatusLabels[step]}
                            </span>
                            <span className={styles['status__caption']}>
                                {completed
                                    ? 'Пройдено'
                                    : active
                                      ? 'Сейчас'
                                      : 'Следующий этап'}
                            </span>
                        </div>
                    </li>
                );
            })}
        </ol>
    );

    return (
        <section className={styles.status} aria-label="Обработка заявки">
            <button
                type="button"
                className={styles['status__trigger']}
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                aria-controls={dialogId}
                onClick={() => {
                    dialogRef.current?.showModal();
                    setIsOpen(true);
                }}
            >
                <span className={styles['status__trigger-text']}>
                    <span className={styles['status__trigger-label']}>
                        {processingStatusLabels[current]}
                    </span>
                    <span className={styles['status__caption']}>
                        Этап {currentIndex + 1} из {processingSteps.length}
                    </span>
                </span>
                <span className={styles['status__trigger-action']}>
                    Все этапы <span aria-hidden="true">↗</span>
                </span>
            </button>
            <div className={styles['status__desktop']}>{steps}</div>
            <dialog
                ref={dialogRef}
                id={dialogId}
                className={styles['status__sheet']}
                aria-labelledby={titleId}
                onClose={() => setIsOpen(false)}
                onClick={(event) => {
                    if (event.target !== event.currentTarget) return;
                    const bounds = event.currentTarget.getBoundingClientRect();
                    if (
                        event.clientX < bounds.left ||
                        event.clientX > bounds.right ||
                        event.clientY < bounds.top ||
                        event.clientY > bounds.bottom
                    )
                        dialogRef.current?.close();
                }}
            >
                <div className={styles['status__sheet-header']}>
                    <h2 id={titleId} className={styles['status__sheet-title']}>
                        Обработка заявки
                    </h2>
                    <button
                        type="button"
                        className={styles['status__close']}
                        aria-label="Закрыть этапы обработки"
                        onClick={() => dialogRef.current?.close()}
                        autoFocus
                    >
                        <span aria-hidden="true">×</span>
                    </button>
                </div>
                {steps}
            </dialog>
        </section>
    );
}
import { useEffect, useId, useRef, useState } from 'react';
