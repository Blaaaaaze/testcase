const rubles = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
});

export function formatMoney(kopecks: number): string {
    if (!Number.isSafeInteger(kopecks)) {
        throw new RangeError('Money must be an integer number of kopecks');
    }

    return rubles.format(kopecks / 100);
}
