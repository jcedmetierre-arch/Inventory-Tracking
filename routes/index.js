const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

//Route to get all users
router.get('/enrollments', userController.getAllProducts);

//Routes to create
router.post("/enrollments", userController.createNewProduct);

module.exports = router;