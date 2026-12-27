import { useState } from 'react';
import { DemoSwitcher } from '../../components/DemoSwitcher/DemoSwitcher.tsx';
import {
    createDemoScenario,
    defaultScenarioId,
} from '../../features/order/scenarios.ts';
import type { DemoScenarioId } from '../../features/order/types.ts';
import { Header } from '../../components/Header/Header.tsx';
import styles from './Order.module.css';

export function Order() {
    const [scenarioId, setScenarioId] =
        useState<DemoScenarioId>(defaultScenarioId);
    const scenario = createDemoScenario(scenarioId);
    const { order } = scenario;

    return (
        <>
            <a className={styles['order__skip-link']} href="#main-content">
                Перейти к содержимому
            </a>
            <Header />
            <main id="main-content" className={styles['order']} tabIndex={-1}>
                <h1 className={styles['order__title']}>
                    Заявка{' '}
                    <span className={styles['order__number']}>
                        № {order.number}
                    </span>
                </h1>
                <DemoSwitcher
                    scenario={scenario}
                    onScenarioChange={setScenarioId}
                />
            </main>
        </>
    );
}
