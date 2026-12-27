/// <reference types="node" />
import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateOrderSummary } from './calculations.ts';
import { trainingOrder } from './data/order.ts';
import { createDemoScenario, demoScenarioIds } from './scenarios.ts';
import { formatMoney } from '../../shared/lib/formatMoney.ts';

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
