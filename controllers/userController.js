const connection = require('../config/db');

// Get all products
exports.getAllProducts = (req, res) => {
    connection.query('SELECT * FROM enrollments', (err, rows, fields) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
};

// Create new product
exports.createNewProduct = (req, res) => {
    const { productName, category, stockCount, locationCode } = req.body;
    
    // Auto-set lastUpdated to current timestamp
    connection.query(
        'INSERT INTO enrollments (productName, category, stockCount, locationCode, lastUpdated) VALUES (?, ?, ?, ?, NOW())',
        [productName, category, stockCount, locationCode],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: err.message });
            }
            res.json({ message: 'Product created successfully', productId: result.insertId });
        }
    );
};