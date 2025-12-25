// calculator.js

function applyDiscount(price, discountPercent) {
    const discountAmount = (price * discountPercent) / 100;
    return {
        discountAmount: Number(discountAmount.toFixed(2)),
        priceAfterDiscount: Number((price - discountAmount).toFixed(2))
    };
}

function applyTax(price, taxPercent) {
    const taxAmount = (price * taxPercent) / 100;
    return {
        taxAmount: Number(taxAmount.toFixed(2)),
        priceAfterTax: Number((price + taxAmount).toFixed(2))
    };
}

module.exports = {
    applyDiscount,
    applyTax
};
