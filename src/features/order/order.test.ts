/// <reference types="node" />
import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateOrderSummary } from './calculations.ts';
import { trainingOrder } from './data/order.ts';
import { createDemoScenario, demoScenarioIds } from './scenarios.ts';
import { formatMoney } from '../../shared/lib/formatMoney.ts';
import { getOrderGuidance } from './guidance.ts';
import { getInvoiceState } from './invoice.ts';

test('training data preserves the 9/10 offer and exact total', () => {
    assert.deepEqual(calculateOrderSummary(trainingOrder.items), {
        totalCount: 10,
        processedCount: 9,
        pendingCount: 1,
        totalKopecks: 13178600,
        isPreliminary: true,
    });
    const pending = trainingOrder.items.find(
        (item) => item.status === 'pending',
    );
    assert.equal(pending?.unitPriceKopecks, null);
    assert.equal(pending?.lineTotalKopecks, null);
});

test('unpriced order has an unknown total rather than zero', () => {
    const { order } = createDemoScenario('received');
    assert.equal(calculateOrderSummary(order.items).totalKopecks, null);
    assert.equal(order.invoice, null);
    assert.equal(order.paymentStatus, 'not_invoiced');
});

test('completed offers use synthetic data and do not reuse the original PDF', () => {
    for (const id of ['proposal_ready', 'confirmed'] as const) {
        const scenario = createDemoScenario(id);
        const summary = calculateOrderSummary(scenario.order.items);
        assert.equal(summary.processedCount, 10);
        assert.equal(summary.totalKopecks, 13778600);
        assert.equal(summary.isPreliminary, false);
        assert.equal(scenario.usesSyntheticData, true);
        assert.equal(scenario.order.invoice, null);
    }
});

test('payment changes independently of processing', () => {
    const { order } = createDemoScenario('paid');
    assert.equal(order.processingStatus, 'matching');
    assert.equal(order.paymentStatus, 'paid');
    assert.equal(calculateOrderSummary(order.items).pendingCount, 1);
});

test('scenarios do not share mutable items or payer details', () => {
    for (const id of demoScenarioIds) {
        const first = createDemoScenario(id);
        first.order.items[0].quantity = 999;
        first.order.payer.name = 'Changed';
        const second = createDemoScenario(id);
        assert.equal(second.order.items[0].quantity, 8);
        assert.equal(second.order.payer.name, trainingOrder.payer.name);
    }
    assert.equal(trainingOrder.items[0].quantity, 8);
});

test('money formatting preserves kopecks and known zero', () => {
    const normalize = (value: string) => value.replace(/\s/g, ' ');
    assert.equal(normalize(formatMoney(13178600)), '131 786 ₽');
    assert.equal(normalize(formatMoney(12345)), '123,45 ₽');
    assert.equal(normalize(formatMoney(0)), '0 ₽');
    assert.throws(() => formatMoney(1.5), RangeError);
});

test('guidance follows processing and keeps partial payment separate', () => {
    const matching = getOrderGuidance(trainingOrder);
    assert.equal(matching.title, 'Подобрано: 9 из 10');
    assert.equal(matching.actionRequired, false);
    const paid = getOrderGuidance(createDemoScenario('paid').order);
    assert.equal(paid.title, matching.title);
    assert.match(paid.description, /подбор продолжается/);
    assert.equal(paid.actionRequired, false);
    assert.equal(
        getOrderGuidance(createDemoScenario('proposal_ready').order)
            .actionRequired,
        true,
    );
});

test('confirmed guidance requests payment only when an invoice exists', () => {
    const { order } = createDemoScenario('confirmed');
    assert.equal(getOrderGuidance(order).actionRequired, false);
    order.paymentStatus = 'unpaid';
    assert.equal(getOrderGuidance(order).actionRequired, false);
    order.invoice = structuredClone(trainingOrder.invoice);
    assert.equal(getOrderGuidance(order).actionRequired, true);
    order.paymentStatus = 'paid';
    assert.equal(getOrderGuidance(order).actionRequired, false);
    assert.match(getOrderGuidance(order).nextAction, /отгрузке/);
});

test('invoice stays hidden during processing even when a PDF or payment exists', () => {
    for (const processingStatus of ['received', 'matching'] as const) {
        for (const paymentStatus of [
            'not_invoiced',
            'unpaid',
            'paid',
        ] as const) {
            assert.equal(
                getInvoiceState({
                    ...trainingOrder,
                    processingStatus,
                    paymentStatus,
                }),
                'proposal_pending',
            );
        }
    }
});

test('ready and confirmed proposals expose only issued invoices', () => {
    for (const processingStatus of ['proposal_ready', 'confirmed'] as const) {
        const order = { ...trainingOrder, processingStatus };
        assert.equal(
            getInvoiceState({ ...order, invoice: null }),
            'invoice_pending',
        );
        assert.equal(
            getInvoiceState({ ...order, paymentStatus: 'not_invoiced' }),
            'invoice_pending',
        );
        assert.equal(getInvoiceState(order), 'available');
        assert.equal(
            getInvoiceState({ ...order, paymentStatus: 'paid' }),
            'available',
        );
    }
});
