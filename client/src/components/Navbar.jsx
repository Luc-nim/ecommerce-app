import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Store } from 'lucide-react';

const Navbar = () => {
    const { cartCount } = useContext(CartContext);
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
        window.location.reload();
    };

    return (
        <nav style={navStyle}>
            <div style={containerStyle}>
                <Link to="/" style={logoStyle}>
                    <Store size={28} color="var(--primary)" />
                    <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>ElectroStore</h2>
                </Link>
                
                <div style={linksStyle}>
                    <Link to="/" style={linkStyle}>Inicio</Link>
                    
                    <Link to="/cart" style={cartBtnStyle}>
                        <div style={{ position: 'relative' }}>
                            <ShoppingCart size={24} />
                            {cartCount > 0 && (
                                <span style={badgeStyle}>{cartCount}</span>
                            )}
                        </div>
                        <span style={{ fontWeight: 600 }}>Carrito</span>
                    </Link>

                    {user ? (
                        <div style={userSectionStyle}>
                            <div style={userInfoStyle}>
                                <User size={20} />
                                <span>{user.email.split('@')[0]}</span>
                            </div>
                            <button onClick={handleLogout} style={logoutBtnStyle} title="Cerrar Sesión">
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" style={loginBtnStyle}>
                            <User size={20} />
                            <span>Ingresar</span>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

const navStyle = {
    backgroundColor: 'white',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    padding: '0.75rem 0'
};

const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
};

const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
    color: 'var(--text-main)'
};

const linksStyle = {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center'
};

const linkStyle = {
    color: 'var(--text-muted)',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '1rem',
    transition: 'color 0.2s'
};

const cartBtnStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: '#f1f5f9',
    padding: '0.5rem 1rem',
    borderRadius: '12px',
    textDecoration: 'none',
    color: 'var(--text-main)',
    transition: 'background-color 0.2s'
};

const badgeStyle = {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    backgroundColor: 'var(--primary)',
    color: 'white',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid white'
};

const userSectionStyle = {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center',
    paddingLeft: '1.5rem',
    borderLeft: '1px solid #e2e8f0'
};

const userInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-muted)',
    fontSize: '0.9rem'
};

const logoutBtnStyle = {
    backgroundColor: 'transparent',
    color: 'var(--danger)',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    padding: '0.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
};

const loginBtnStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    padding: '0.5rem 1.25rem',
    borderRadius: '10px',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '0.9rem'
};

export default Navbar;
