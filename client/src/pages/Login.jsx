import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, LogIn, UserPlus, ShieldCheck } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isRegistering ? 'register' : 'login';
        setMessage({ text: 'Procesando...', type: 'info' });
        
        try {
            const response = await axios.post(`http://localhost:5000/api/auth/${endpoint}`, { email, password });
            setMessage({ text: response.data.message, type: 'success' });
            
            if (!isRegistering) {
                localStorage.setItem('user', JSON.stringify(response.data.user));
                setTimeout(() => navigate('/'), 1500);
            } else {
                setTimeout(() => setIsRegistering(false), 1500);
            }
        } catch (error) {
            setMessage({ 
                text: error.response?.data?.message || 'Error en la autenticación', 
                type: 'danger' 
            });
        }
    };

    return (
        <div style={pageContainerStyle}>
            <div className="card" style={loginCardStyle}>
                <div style={iconHeaderStyle}>
                    <div style={iconCircleStyle}>
                        {isRegistering ? <UserPlus size={32} /> : <ShieldCheck size={32} />}
                    </div>
                    <h1 style={{ margin: '1rem 0 0.5rem 0' }}>
                        {isRegistering ? 'Crea tu cuenta' : '¡Bienvenido de nuevo!'}
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {isRegistering 
                            ? 'Únete a ElectroStore y empieza a comprar' 
                            : 'Ingresa tus credenciales para acceder'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={formStyle}>
                    <div className="input-group">
                        <label>Correo Electrónico</label>
                        <div style={inputIconWrapperStyle}>
                            <Mail size={18} style={inputIconStyle} />
                            <input 
                                type="email" 
                                placeholder="tu@email.com" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                                style={inputWithIconStyle}
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Contraseña</label>
                        <div style={inputIconWrapperStyle}>
                            <Lock size={18} style={inputIconStyle} />
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                style={inputWithIconStyle}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary" style={submitBtnStyle}>
                        {isRegistering ? <UserPlus size={20} /> : <LogIn size={20} />}
                        {isRegistering ? 'Registrarse ahora' : 'Iniciar Sesión'}
                    </button>
                </form>

                {message.text && (
                    <div style={{ 
                        ...messageStyle, 
                        backgroundColor: message.type === 'success' ? '#dcfce7' : message.type === 'danger' ? '#fee2e2' : '#f1f5f9',
                        color: message.type === 'success' ? '#166534' : message.type === 'danger' ? '#991b1b' : '#475569'
                    }}>
                        {message.text}
                    </div>
                )}

                <div style={footerStyle}>
                    <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                        {isRegistering ? '¿Ya tienes una cuenta?' : '¿Aún no tienes cuenta?'}
                    </p>
                    <button 
                        onClick={() => {
                            setIsRegistering(!isRegistering);
                            setMessage({ text: '', type: '' });
                        }} 
                        style={toggleBtnStyle}
                    >
                        {isRegistering ? 'Inicia sesión aquí' : 'Regístrate gratis'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const pageContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '70vh',
    padding: '1rem'
};

const loginCardStyle = {
    width: '100%',
    maxWidth: '450px',
    padding: '2.5rem',
    textAlign: 'center'
};

const iconHeaderStyle = {
    marginBottom: '2rem'
};

const iconCircleStyle = {
    width: '64px',
    height: '64px',
    backgroundColor: '#f1f5f9',
    color: 'var(--primary)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto'
};

const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
};

const inputIconWrapperStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
};

const inputIconStyle = {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)'
};

const inputWithIconStyle = {
    paddingLeft: '40px'
};

const submitBtnStyle = {
    width: '100%',
    marginTop: '1rem',
    padding: '1rem'
};

const messageStyle = {
    marginTop: '1.5rem',
    padding: '0.75rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: 500
};

const footerStyle = {
    marginTop: '2rem',
    paddingTop: '1.5rem',
    borderTop: '1px solid #e2e8f0'
};

const toggleBtnStyle = {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: '0.5rem',
    fontSize: '1rem'
};

export default Login;
