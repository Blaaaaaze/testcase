import { BottomSheet } from '../BottomSheet/BottomSheet.tsx';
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
            <BottomSheet
                title="Обработка заявки"
                closeLabel="Закрыть этапы обработки"
                closeOnMedia="(min-width: 768px)"
                triggerClassName={styles['status__trigger']}
                trigger={
                    <>
                        <span className={styles['status__trigger-text']}>
                            <span className={styles['status__trigger-label']}>
                                {processingStatusLabels[current]}
                            </span>
                            <span className={styles['status__caption']}>
                                Этап {currentIndex + 1} из{' '}
                                {processingSteps.length}
                            </span>
                        </span>
                        <span className={styles['status__trigger-action']}>
                            Все этапы <span aria-hidden="true">↗</span>
                        </span>
                    </>
                }
            >
                {steps}
            </BottomSheet>
            <div className={styles['status__desktop']}>{steps}</div>
        </section>
    );
}
