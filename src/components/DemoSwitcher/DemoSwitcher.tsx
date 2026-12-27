import {
    demoScenarioIds,
    type DemoScenarioId,
} from '../../features/order/scenarios.ts';
import styles from './DemoSwitcher.module.css';

const labels: Record<DemoScenarioId, string> = {
    received: 'Получена',
    matching: 'Подбор товаров',
    proposal_ready: 'На согласовании',
    confirmed: 'Подтверждена',
    paid: 'Заказ подтверждён · счёт оплачен',
};

interface DemoSwitcherProps {
    scenario: DemoScenarioId;
    onScenarioChange: (id: DemoScenarioId) => void;
}

export function DemoSwitcher({
    scenario,
    onScenarioChange,
}: DemoSwitcherProps) {
    return (
        <div className={styles['demo-switcher']}>
            <label
                htmlFor="demo-scenario"
                className={styles['demo-switcher__label']}
            >
                Демо-состояние
            </label>
            <select
                id="demo-scenario"
                className={styles['demo-switcher__select']}
                value={scenario}
                onChange={(event) => {
                    const id = demoScenarioIds.find(
                        (candidate) => candidate === event.target.value,
                    );
                    if (id) onScenarioChange(id);
                }}
            >
                {demoScenarioIds.map((id) => (
                    <option key={id} value={id}>
                        {labels[id]}
                    </option>
                ))}
            </select>
        </div>
    );
}
