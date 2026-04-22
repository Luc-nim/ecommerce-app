const User = require('../models/User');

exports.register = (req, res) => {
    try {
        const { email, password } = req.body;
        if (User.findByEmail(email)) {
            return res.status(400).json({ message: "Usuario ya existe" });
        }
        const newUser = User.create({ email, password });
        res.status(201).json({ message: "Usuario registrado correctamente", user: { id: newUser.id, email: newUser.email } });
    } catch (error) {
        res.status(500).json({ message: "Error al registrar usuario", error });
    }
};

exports.login = (req, res) => {
    try {
        const { email, password } = req.body;
        const user = User.findByEmail(email);
        if (!user || user.password !== password) {
            return res.status(401).json({ message: "Credenciales inválidas" });
        }
        res.status(200).json({ message: "Login exitoso", user: { id: user.id, email: user.email } });
    } catch (error) {
        res.status(500).json({ message: "Error al iniciar sesión", error });
    }
};
