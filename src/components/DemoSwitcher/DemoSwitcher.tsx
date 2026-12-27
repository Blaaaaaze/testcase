import { demoScenarioIds } from '../../features/order/scenarios.ts';
import type {
    DemoScenario,
    DemoScenarioId,
} from '../../features/order/types.ts';
import styles from './DemoSwitcher.module.css';

const labels: Record<DemoScenarioId, string> = {
    received: 'Получена',
    matching: 'Подбор товаров',
    proposal_ready: 'На согласовании',
    confirmed: 'Подтверждена',
    paid: 'Подбор · счёт оплачен',
};

interface DemoSwitcherProps {
    scenario: DemoScenario;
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
                value={scenario.id}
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
