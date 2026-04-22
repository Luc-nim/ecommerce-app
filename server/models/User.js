const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/users.json');

// Asegurar que el directorio data exista
if (!fs.existsSync(path.join(__dirname, '../data'))) {
    fs.mkdirSync(path.join(__dirname, '../data'));
}

// Inicializar archivo si no existe
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
}

class User {
    static getAll() {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    }

    static findByEmail(email) {
        const users = this.getAll();
        return users.find(u => u.email === email);
    }

    static create(userData) {
        const users = this.getAll();
        const newUser = {
            id: Date.now(),
            ...userData
        };
        users.push(newUser);
        fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
        return newUser;
    }
}

module.exports = User;
