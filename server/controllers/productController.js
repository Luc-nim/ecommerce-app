const Product = require('../models/Product');

exports.getAllProducts = (req, res) => {
    try {
        const products = Product.getAll();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener productos", error });
    }
};

exports.getProductById = (req, res) => {
    try {
        const product = Product.getById(req.params.id);
        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404).json({ message: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error al obtener producto", error });
    }
};

exports.createProduct = (req, res) => {
    try {
        const newProduct = Product.create(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: "Error al crear producto", error });
    }
};

exports.updateProduct = (req, res) => {
    try {
        const updatedProduct = Product.update(req.params.id, req.body);
        if (updatedProduct) {
            res.status(200).json(updatedProduct);
        } else {
            res.status(404).json({ message: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar producto", error });
    }
};

exports.deleteProduct = (req, res) => {
    try {
        const deleted = Product.delete(req.params.id);
        if (deleted) {
            res.status(200).json({ message: "Producto eliminado correctamente" });
        } else {
            res.status(404).json({ message: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar producto", error });
    }
};
