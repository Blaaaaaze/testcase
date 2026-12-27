import { useMemo } from 'react';
import { calculateOrderSummary } from '../../features/order/calculations.ts';
import { getOrderGuidance } from '../../features/order/guidance.ts';
import { getInvoiceState } from '../../features/order/invoice.ts';
import {
    createDemoScenario,
    defaultScenarioId,
    demoScenarioIds,
} from '../../features/order/scenarios.ts';
import { Header } from '../../components/Header/Header.tsx';
import { Buyer } from '../../components/Buyer/Buyer.tsx';
import { Status } from '../../components/Status/Status.tsx';
import { OrderInfo } from '../../components/OrderInfo/OrderInfo.tsx';
import { Items } from '../../components/Items/Items.tsx';
import { Summary } from '../../components/Summary/Summary.tsx';
import { Invoice } from '../../components/Invoice/Invoice.tsx';
import styles from './Order.module.css';

export function Order() {
    const requested = new URLSearchParams(window.location.search).get('demo');
    const id = demoScenarioIds.find((candidate) => candidate === requested);
    const { order, summary, guidance, invoiceState } = useMemo(() => {
        const order = createDemoScenario(id ?? defaultScenarioId);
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
            <Header />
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
                <Items items={order.items} summary={summary} />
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
