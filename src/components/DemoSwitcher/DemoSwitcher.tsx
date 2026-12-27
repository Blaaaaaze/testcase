import { useEffect, useRef } from 'react';
import {
    demoScenarioIds,
    type DemoScenarioId,
} from '../../features/order/scenarios.ts';
import { processingStatusLabels } from '../../features/order/statuses.ts';
import { BottomSheet } from '../BottomSheet/BottomSheet.tsx';
import styles from './DemoSwitcher.module.css';

interface DemoSwitcherProps {
    scenario: DemoScenarioId;
    onScenarioChange: (id: DemoScenarioId) => void;
}

const desktop = '(min-width: 768px)';

export function DemoSwitcher({
    scenario,
    onScenarioChange,
}: DemoSwitcherProps) {
    const menu = useRef<HTMLDetailsElement>(null);
    const trigger = useRef<HTMLElement>(null);

    useEffect(() => {
        const media = window.matchMedia(desktop);
        const close = () => menu.current?.removeAttribute('open');
        const outside = (event: Event) => {
            if (
                event.target instanceof Node &&
                !menu.current?.contains(event.target)
            )
                close();
        };
        document.addEventListener('pointerdown', outside);
        document.addEventListener('focusin', outside);
        media.addEventListener('change', close);
        return () => {
            document.removeEventListener('pointerdown', outside);
            document.removeEventListener('focusin', outside);
            media.removeEventListener('change', close);
        };
    }, []);

    function dismiss() {
        if (menu.current?.open) {
            menu.current.open = false;
            trigger.current?.focus();
        }
    }

    const caption = (
        <>
            Демо
            <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden="true"
                className={styles['demo-switcher__arrow']}
            >
                <path
                    d="m4 6 4 4 4-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                />
            </svg>
        </>
    );

    const options = (
        <div role="group" aria-label="Демо-сценарии">
            {demoScenarioIds.map((id) => (
                <button
                    key={id}
                    type="button"
                    className={styles['demo-switcher__option']}
                    aria-pressed={id === scenario}
                    onClick={(event) => {
                        event.currentTarget.closest('dialog')?.close();
                        dismiss();
                        onScenarioChange(id);
                    }}
                >
                    {id === 'paid'
                        ? 'Счёт оплачен'
                        : processingStatusLabels[id]}
                    {id === scenario && <span aria-hidden="true">✓</span>}
                </button>
            ))}
        </div>
    );

    return (
        <div className={styles['demo-switcher']}>
            <div className={styles['demo-switcher__mobile']}>
                <BottomSheet
                    title="Демо-сценарии"
                    trigger={caption}
                    triggerClassName={styles['demo-switcher__trigger']}
                    closeOnMedia={desktop}
                >
                    {options}
                </BottomSheet>
            </div>
            <details
                ref={menu}
                className={styles['demo-switcher__desktop']}
                onKeyDown={(event) => {
                    if (event.key === 'Escape') dismiss();
                }}
            >
                <summary
                    ref={trigger}
                    className={styles['demo-switcher__trigger']}
                >
                    {caption}
                </summary>
                <div className={styles['demo-switcher__dropdown']}>
                    {options}
                </div>
            </details>
        </div>
    );
}
