const express = require("express");
const validateInputs = require("./middleware/validate");
const calc = require("./calculator");

const app = express();
app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.send("Discount & Tax Calculator API is running");
});

/**
 * POST /calculate
 * Body:
 * {
 *   "price": 2000,
 *   "discount": 10,
 *   "tax": 5
 * }
 */
app.post("/calculate", validateInputs, (req, res) => {
    const { price, discount, tax } = req.body;

    // Step 1: Apply discount
    const discountResult = calc.applyDiscount(price, discount);

    // Step 2: Apply tax on discounted price
    const taxResult = calc.applyTax(
        discountResult.priceAfterDiscount,
        tax
    );

    res.json({
        originalPrice: price,
        discountPercent: discount,
        discountAmount: discountResult.discountAmount,
        priceAfterDiscount: discountResult.priceAfterDiscount,
        taxPercent: tax,
        taxAmount: taxResult.taxAmount,
        finalPayableAmount: taxResult.priceAfterTax
    });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Discount & Tax Calculator running on port ${PORT}`);
});
