import { useEffect, useMemo, useState } from 'react';
import { calculateOrderSummary } from '../../features/order/calculations.ts';
import { getOrderGuidance } from '../../features/order/guidance.ts';
import { getInvoiceState } from '../../features/order/invoice.ts';
import {
    type DemoScenarioId,
    createDemoScenario,
    defaultScenarioId,
    demoScenarioIds,
} from '../../features/order/scenarios.ts';
import { DemoSwitcher } from '../../components/DemoSwitcher/DemoSwitcher.tsx';
import { Header } from '../../components/Header/Header.tsx';
import { Buyer } from '../../components/Buyer/Buyer.tsx';
import { Status } from '../../components/Status/Status.tsx';
import { OrderInfo } from '../../components/OrderInfo/OrderInfo.tsx';
import { Items } from '../../components/Items/Items.tsx';
import { Summary } from '../../components/Summary/Summary.tsx';
import { Invoice } from '../../components/Invoice/Invoice.tsx';
import styles from './Order.module.css';

function readScenario() {
    const requested = new URLSearchParams(window.location.search).get('demo');
    return (
        demoScenarioIds.find((candidate) => candidate === requested) ??
        defaultScenarioId
    );
}

export function Order() {
    const [id, setId] = useState(readScenario);
    useEffect(() => {
        const sync = () => setId(readScenario());
        window.addEventListener('popstate', sync);
        return () => window.removeEventListener('popstate', sync);
    }, []);

    function changeScenario(next: DemoScenarioId) {
        const url = new URL(window.location.href);
        if (url.searchParams.get('demo') === next) return;
        url.searchParams.set('demo', next);
        window.history.pushState(null, '', url);
        setId(next);
    }

    const { order, summary, guidance, invoiceState } = useMemo(() => {
        const order = createDemoScenario(id);
        const summary = calculateOrderSummary(order.items);
        return {
            order,
            summary,
            guidance: getOrderGuidance(order, summary),
            invoiceState: getInvoiceState(order),
        };
    }, [id]);

    return (
        <>
            <a className={styles['order__skip-link']} href="#main-content">
                Перейти к содержимому
            </a>
            <Header>
                <DemoSwitcher scenario={id} onScenarioChange={changeScenario} />
            </Header>
            <main id="main-content" className={styles['order']} tabIndex={-1}>
                <h1 className={styles['order__title']}>
                    Заявка{' '}
                    <span className={styles['order__number']}>
                        № {order.number}
                    </span>
                </h1>
                <Buyer payer={order.payer} />
                <Status current={order.processingStatus} />
                <OrderInfo guidance={guidance} />
                <Items key={id} items={order.items} summary={summary} />
                <div className={styles['order__summary']}>
                    <Summary
                        summary={summary}
                        issued={invoiceState === 'available'}
                    />
                    <Invoice
                        state={invoiceState}
                        invoice={order.invoice}
                        paymentStatus={order.paymentStatus}
                    />
                </div>
            </main>
        </>
    );
}
