// middleware/validate.js

function validateInputs(req, res, next) {
    const { price, discount, tax } = req.body;

    if (price === undefined || price <= 0) {
        return res.status(400).json({
            error: "Price must be a positive number"
        });
    }

    if (discount < 0 || tax < 0) {
        return res.status(400).json({
            error: "Discount and tax cannot be negative"
        });
    }

    next(); // pass control to next middleware / route
}

module.exports = validateInputs;
