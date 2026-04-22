import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, Package, Info, Tag } from 'lucide-react';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const [imgError, setImgError] = useState(false);

    return (
        <div className="card" style={cardStyle}>
            <div style={imageContainerStyle}>
                {(!product.image || imgError) ? (
                    <div style={placeholderStyle}>
                        <Package size={48} color="var(--text-muted)" />
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Sin imagen</span>
                    </div>
                ) : (
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        style={imgStyle} 
                        onError={() => setImgError(true)}
                    />
                )}
                <div style={tagStyle}>
                    <Tag size={14} />
                    <span>Nuevo</span>
                </div>
            </div>
            
            <div style={contentStyle}>
                <h3 style={titleStyle}>{product.name}</h3>
                <div style={descriptionStyle}>
                    <Info size={14} style={{ flexShrink: 0 }} />
                    <p style={{ margin: 0 }}>{product.description}</p>
                </div>
                
                <div style={footerStyle}>
                    <div style={priceContainerStyle}>
                        <span style={priceLabelStyle}>Precio</span>
                        <span style={priceStyle}>S/ {product.price}</span>
                    </div>
                    <button onClick={() => addToCart(product)} style={addBtnStyle}>
                        <ShoppingCart size={18} />
                        <span>Añadir</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

const cardStyle = {
    width: '280px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    height: '100%'
};

const imageContainerStyle = {
    height: '200px',
    backgroundColor: '#f1f5f9',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
};

const placeholderStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem'
};

const imgStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
};

const tagStyle = {
    position: 'absolute',
    top: '12px',
    left: '12px',
    backgroundColor: 'var(--primary)',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
};

const contentStyle = {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    flex: 1
};

const titleStyle = {
    fontSize: '1.1rem',
    fontWeight: 700,
    margin: '0 0 0.5rem 0',
    color: 'var(--text-main)',
    textAlign: 'left'
};

const descriptionStyle = {
    display: 'flex',
    gap: '0.5rem',
    fontSize: '0.875rem',
    color: 'var(--text-muted)',
    marginBottom: '1.25rem',
    textAlign: 'left',
    lineHeight: '1.4'
};

const footerStyle = {
    marginTop: 'auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '1rem',
    borderTop: '1px solid #f1f5f9'
};

const priceContainerStyle = {
    display: 'flex',
    flexDirection: 'column'
};

const priceLabelStyle = {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
};

const priceStyle = {
    fontSize: '1.25rem',
    fontWeight: 800,
    color: 'var(--primary)'
};

const addBtnStyle = {
    backgroundColor: 'var(--primary)',
    color: 'white',
    border: 'none',
    padding: '0.6rem 1rem',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 600,
    fontSize: '0.9rem',
    cursor: 'pointer'
};

export default ProductCard;
