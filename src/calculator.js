function calculateSubtotal(items) {
    return items.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
}

function calculateDiscount(subtotal, discountPercentage) {
    if (discountPercentage < 0 || discountPercentage > 100) {
        throw new Error("Invalid discount percentage");
    }

    return subtotal * (discountPercentage / 100);
}

function calculateFinalPrice(items, discountPercentage = 0) {
    const subtotal = calculateSubtotal(items);
    const discount = calculateDiscount(
        subtotal,
        discountPercentage
    );

    return subtotal - discount;
}

module.exports = {
    calculateSubtotal,
    calculateDiscount,
    calculateFinalPrice
};
