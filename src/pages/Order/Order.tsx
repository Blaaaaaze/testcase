import {
    createDemoScenario,
    defaultScenarioId,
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
    const scenario = createDemoScenario(defaultScenarioId);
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
                <Buyer payer={order.payer} />
                <Status current={order.processingStatus} />
                <OrderInfo order={order} />
                <Items items={order.items} />
                <div className={styles['order__summary']}>
                    <Summary items={order.items} />
                    <Invoice
                        processingStatus={order.processingStatus}
                        invoice={order.invoice}
                        paymentStatus={order.paymentStatus}
                    />
                </div>
            </main>
        </>
    );
}
