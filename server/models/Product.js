const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/products.json');

// Asegurar que el directorio data exista
if (!fs.existsSync(path.join(__dirname, '../data'))) {
    fs.mkdirSync(path.join(__dirname, '../data'));
}

// Inicializar archivo si no existe
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([
        { 
            id: 1, 
            name: "MacBook Pro M2", 
            price: 7500, 
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000", 
            description: "Potente laptop Apple con chip M2 y pantalla Liquid Retina." 
        },
        { 
            id: 3, 
            name: "Teclado Keychron Q1", 
            price: 850, 
            image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1000", 
            description: "Teclado mecánico premium personalizable con cuerpo de aluminio." 
        }
    ], null, 2));
}

class Product {
    static getAll() {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    }

    static getById(id) {
        const products = this.getAll();
        return products.find(p => p.id === parseInt(id));
    }

    static create(productData) {
        const products = this.getAll();
        const newProduct = {
            id: Date.now(),
            ...productData
        };
        products.push(newProduct);
        fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
        return newProduct;
    }

    static update(id, productData) {
        const products = this.getAll();
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products[index] = { ...products[index], ...productData };
            fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
            return products[index];
        }
        return null;
    }

    static delete(id) {
        let products = this.getAll();
        const initialLength = products.length;
        products = products.filter(p => p.id !== parseInt(id));
        if (products.length !== initialLength) {
            fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
            return true;
        }
        return false;
    }
}

module.exports = Product;
