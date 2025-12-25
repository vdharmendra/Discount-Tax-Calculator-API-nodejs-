#   

A simple Node.js + Express REST API that calculates the final payable amount after applying a discount and tax to a given price.
The API includes input validation middleware to ensure safe and correct calculations.

### 📌 Features

Apply percentage-based discounts
Apply percentage-based tax after discount
Input validation using Express middlewar
JSON-based REST API
Simple and modular code structure

### 🛠️ Tech Stack
Node.js
Express.js
HTML5
CSS3
npm


### Description
- price: Original price (must be a positive number)
- discount: Discount percentage (cannot be negative)
- tax: Tax percentage (cannot be negative)

### 🧠 How It Works

- Client sends a request to /calculate
- Validation middleware checks the inputs
- Discount is applied to the original price
- Tax is applied to the discounted price
- Final payable amount is returned as JSON

### 📌 Notes

- This API does not use a database
- All calculations are done in-memory
- Designed for learning and small projects