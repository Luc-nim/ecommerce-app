import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { ShoppingBag, Trash2, ArrowLeft, CreditCard, Mail, CheckCircle, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, clearCart } = useContext(CartContext);
    const [step, setStep] = useState('cart'); // steps: cart, email, confirmation
    const [email, setEmail] = useState('');

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleCheckout = (e) => {
        e.preventDefault();
        setStep('confirmation');
        clearCart();
    };

    if (step === 'confirmation') {
        return (
            <div style={containerStyle}>
                <div className="card" style={confirmationCardStyle}>
                    <CheckCircle size={80} color="var(--success)" style={{ marginBottom: '1.5rem' }} />
                    <h1 style={{ marginBottom: '1rem' }}>¡Pedido Recibido!</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                        Hemos enviado un correo a <strong>{email}</strong> con los detalles para completar tu pago. 
                        Por favor, revisa tu bandeja de entrada.
                    </p>
                    <Link to="/" className="btn-primary" style={{ textDecoration: 'none', padding: '1rem 2rem' }}>
                        Volver a la tienda
                    </Link>
                </div>
            </div>
        );
    }

    if (step === 'email') {
        return (
            <div style={containerStyle}>
                <button onClick={() => setStep('cart')} style={backBtnStyle}>
                    <ArrowLeft size={18} /> Volver al carrito
                </button>
                <div className="card" style={emailCardStyle}>
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <Mail size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                        <h2>Detalles del Pago</h2>
                        <p style={{ color: 'var(--text-muted)' }}>Ingresa tu correo para recibir las instrucciones de pago</p>
                    </div>
                    <form onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="input-group">
                            <label>Tu Correo Electrónico</label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
                                <input 
                                    type="email" 
                                    placeholder="ejemplo@correo.com" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    required 
                                    style={{ paddingLeft: '40px' }}
                                />
                            </div>
                        </div>
                        <div style={summaryBoxStyle}>
                            <span>Total a pagar:</span>
                            <strong style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>S/ {total.toFixed(2)}</strong>
                        </div>
                        <button type="submit" className="btn-primary" style={{ padding: '1rem' }}>
                            <Send size={20} /> Enviar instrucciones
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div style={containerStyle}>
            <header style={headerStyle}>
                <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: 0 }}>
                    <ShoppingBag size={32} color="var(--primary)" />
                    Tu Carrito
                </h1>
                <Link to="/" style={backLinkStyle}>
                    <ArrowLeft size={18} />
                    Seguir comprando
                </Link>
            </header>

            {cart.length === 0 ? (
                <div className="card" style={emptyCartStyle}>
                    <ShoppingBag size={64} color="#e2e8f0" />
                    <h2>Tu carrito está vacío</h2>
                    <p style={{ color: 'var(--text-muted)' }}>¡Parece que aún no has añadido nada!</p>
                    <Link to="/" className="btn-primary" style={{ marginTop: '1rem', textDecoration: 'none' }}>
                        Ir a la tienda
                    </Link>
                </div>
            ) : (
                <div style={cartLayoutStyle}>
                    <div style={itemsSectionStyle}>
                        {cart.map(item => (
                            <div key={item.id} className="card" style={itemCardStyle}>
                                <div style={itemInfoStyle}>
                                    <div style={itemImagePlaceholderStyle}>
                                        <ShoppingBag size={24} color="var(--text-muted)" />
                                    </div>
                                    <div>
                                        <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem' }}>{item.name}</h3>
                                        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            Cantidad: <strong>{item.quantity}</strong>
                                        </p>
                                    </div>
                                </div>
                                <div style={itemPriceActionStyle}>
                                    <span style={itemPriceStyle}>S/ {(item.price * item.quantity).toFixed(2)}</span>
                                    <button 
                                        onClick={() => removeFromCart(item.id)} 
                                        style={removeBtnStyle}
                                        title="Eliminar del carrito"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        <button onClick={clearCart} style={clearBtnStyle}>
                            <Trash2 size={16} />
                            Vaciar todo el carrito
                        </button>
                    </div>

                    <div style={summaryWrapperStyle}>
                        <div className="card" style={summaryCardStyle}>
                            <h3 style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                                Resumen del pedido
                            </h3>
                            <div style={summaryRowStyle}>
                                <span>Subtotal</span>
                                <span>S/ {total.toFixed(2)}</span>
                            </div>
                            <div style={summaryRowStyle}>
                                <span>Envío</span>
                                <span style={{ color: 'var(--success)', fontWeight: 600 }}>Gratis</span>
                            </div>
                            <div style={{ ...summaryRowStyle, borderTop: '1px solid #e2e8f0', marginTop: '1rem', paddingTop: '1rem' }}>
                                <strong style={{ fontSize: '1.25rem' }}>Total</strong>
                                <strong style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>S/ {total.toFixed(2)}</strong>
                            </div>
                            <button onClick={() => setStep('email')} className="btn-primary" style={checkoutBtnStyle}>
                                <CreditCard size={20} />
                                Proceder al pago
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const containerStyle = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '2rem 1rem'
};

const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2.5rem'
};

const backLinkStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--primary)',
    textDecoration: 'none',
    fontWeight: 600,
    fontSize: '0.9rem'
};

const backBtnStyle = {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    fontWeight: 600,
    marginBottom: '1rem'
};

const emptyCartStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 2rem',
    gap: '1rem',
    textAlign: 'center'
};

const cartLayoutStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 350px',
    gap: '2rem',
    alignItems: 'start'
};

const itemsSectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
};

const itemCardStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.25rem'
};

const itemInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem'
};

const itemImagePlaceholderStyle = {
    width: '60px',
    height: '60px',
    backgroundColor: '#f1f5f9',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
};

const itemPriceActionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem'
};

const itemPriceStyle = {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'var(--text-main)'
};

const removeBtnStyle = {
    backgroundColor: '#fee2e2',
    color: 'var(--danger)',
    border: 'none',
    padding: '0.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s'
};

const clearBtnStyle = {
    alignSelf: 'flex-start',
    backgroundColor: 'transparent',
    color: 'var(--text-muted)',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.875rem',
    padding: '0.5rem',
    cursor: 'pointer',
    marginTop: '0.5rem'
};

const summaryWrapperStyle = {
    position: 'sticky',
    top: '100px'
};

const summaryCardStyle = {
    padding: '1.5rem'
};

const summaryRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.75rem',
    color: 'var(--text-muted)'
};

const checkoutBtnStyle = {
    width: '100%',
    marginTop: '1.5rem',
    padding: '1rem'
};

const emailCardStyle = {
    maxWidth: '500px',
    margin: '2rem auto',
    padding: '3rem'
};

const confirmationCardStyle = {
    maxWidth: '600px',
    margin: '4rem auto',
    padding: '4rem',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
};

const summaryBoxStyle = {
    backgroundColor: '#f8fafc',
    padding: '1.25rem',
    borderRadius: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid #e2e8f0'
};

export default Cart;
