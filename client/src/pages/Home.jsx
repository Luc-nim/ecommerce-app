import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { PlusCircle, Trash2, LayoutGrid, ListPlus, Package, Edit3, Save, X } from 'lucide-react';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', image: '' });
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    
    // Obtener usuario del localStorage para verificar si es admin
    const user = JSON.parse(localStorage.getItem('user'));

    const fetchProducts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/products');
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching products", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/products', newProduct);
            setNewProduct({ name: '', price: '', description: '', image: '' });
            setShowForm(false);
            fetchProducts();
        } catch (error) {
            console.error("Error creating product", error);
        }
    };

    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:5000/api/products/${editingProduct.id}`, editingProduct);
            setEditingProduct(null);
            fetchProducts();
        } catch (error) {
            console.error("Error updating product", error);
        }
    };

    const handleDeleteProduct = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            try {
                await axios.delete(`http://localhost:5000/api/products/${id}`);
                fetchProducts();
            } catch (error) {
                console.error("Error deleting product", error);
            }
        }
    };

    if (loading) return (
        <div style={centerStyle}>
            <div className="loader"></div>
            <p>Cargando productos...</p>
        </div>
    );

    return (
        <div className="home-container">
            <header style={headerStyle}>
                <div>
                    <h1 style={{ margin: 0, fontSize: '2rem' }}>Descubre lo mejor</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Explora nuestra colección de tecnología premium</p>
                </div>
                {user && (
                    <button 
                        onClick={() => {
                            setShowForm(!showForm);
                            setEditingProduct(null);
                        }} 
                        style={toggleBtnStyle}
                        className="btn-primary"
                    >
                        {showForm ? <X size={20} /> : <PlusCircle size={20} />}
                        {showForm ? 'Cancelar' : 'Nuevo Producto'}
                    </button>
                )}
            </header>
            
            {user && (showForm || editingProduct) && (
                <div className="card" style={formCardStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        {editingProduct ? <Edit3 color="var(--primary)" /> : <ListPlus color="var(--primary)" />}
                        <h3 style={{ margin: 0 }}>
                            {editingProduct ? `Editando: ${editingProduct.name}` : 'Agregar Nuevo Producto'}
                        </h3>
                    </div>
                    <form onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct} style={formStyle}>
                        <div className="input-group">
                            <label>Nombre del Producto</label>
                            <input 
                                type="text" 
                                placeholder="Ej. MacBook Pro" 
                                value={editingProduct ? editingProduct.name : newProduct.name} 
                                onChange={(e) => editingProduct 
                                    ? setEditingProduct({...editingProduct, name: e.target.value})
                                    : setNewProduct({...newProduct, name: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Precio (S/)</label>
                            <input 
                                type="number" 
                                placeholder="0.00" 
                                value={editingProduct ? editingProduct.price : newProduct.price} 
                                onChange={(e) => editingProduct 
                                    ? setEditingProduct({...editingProduct, price: e.target.value})
                                    : setNewProduct({...newProduct, price: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="input-group" style={{ flex: '1 1 100%' }}>
                            <label>Descripción</label>
                            <input 
                                type="text" 
                                placeholder="Breve descripción del producto..." 
                                value={editingProduct ? editingProduct.description : newProduct.description} 
                                onChange={(e) => editingProduct 
                                    ? setEditingProduct({...editingProduct, description: e.target.value})
                                    : setNewProduct({...newProduct, description: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="input-group" style={{ flex: '1 1 100%' }}>
                            <label>URL de Imagen (Opcional)</label>
                            <input 
                                type="text" 
                                placeholder="https://ejemplo.com/imagen.jpg" 
                                value={editingProduct ? editingProduct.image : newProduct.image} 
                                onChange={(e) => editingProduct 
                                    ? setEditingProduct({...editingProduct, image: e.target.value})
                                    : setNewProduct({...newProduct, image: e.target.value})} 
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                            <button type="submit" style={submitBtnStyle} className="btn-primary">
                                {editingProduct ? <Save size={20} /> : <PlusCircle size={20} />}
                                {editingProduct ? 'Guardar Cambios' : 'Publicar Producto'}
                            </button>
                            {editingProduct && (
                                <button 
                                    type="button" 
                                    onClick={() => setEditingProduct(null)}
                                    style={{ ...submitBtnStyle, backgroundColor: 'var(--secondary)' }}
                                    className="btn-primary"
                                >
                                    <X size={20} />
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            )}

            <div style={sectionTitleStyle}>
                <LayoutGrid size={20} color="var(--primary)" />
                <h2 style={{ margin: 0 }}>Todos los Productos</h2>
            </div>

            <div className="products-grid" style={gridStyle}>
                {products.length > 0 ? (
                    products.map(product => (
                        <div key={product.id} style={{ position: 'relative' }}>
                            <ProductCard product={product} />
                            {user && (
                                <div style={actionOverlayStyle}>
                                    <button 
                                        onClick={() => {
                                            setEditingProduct(product);
                                            setShowForm(false);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                        style={editBtnOverlayStyle}
                                        title="Editar Producto"
                                    >
                                        <Edit3 size={16} />
                                    </button>
                                    <button 
                                        onClick={() => handleDeleteProduct(product.id)}
                                        style={deleteBtnOverlayStyle}
                                        title="Eliminar Producto"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div style={emptyStyle}>
                        <Package size={64} color="#e2e8f0" />
                        <p>No hay productos disponibles actualmente.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const centerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    gap: '1rem'
};

const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '3rem',
    flexWrap: 'wrap',
    gap: '1rem'
};

const toggleBtnStyle = {
    padding: '0.6rem 1.25rem',
    borderRadius: '12px',
    fontSize: '0.9rem'
};

const formCardStyle = {
    padding: '2rem',
    marginBottom: '3rem',
    maxWidth: '800px',
    margin: '0 auto 3rem',
    border: '2px solid var(--primary)'
};

const formStyle = {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
};

const submitBtnStyle = {
    flex: 1,
    marginTop: '1rem',
    padding: '1rem'
};

const sectionTitleStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginBottom: '2rem',
    borderBottom: '2px solid #e2e8f0',
    paddingBottom: '0.75rem'
};

const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '2rem',
    justifyItems: 'center'
};

const actionOverlayStyle = {
    position: 'absolute',
    top: '12px',
    right: '12px',
    display: 'flex',
    gap: '8px'
};

const deleteBtnOverlayStyle = {
    backgroundColor: 'white',
    color: 'var(--danger)',
    border: 'none',
    borderRadius: '10px',
    width: '36px',
    height: '36px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow)',
    transition: 'all 0.2s'
};

const editBtnOverlayStyle = {
    backgroundColor: 'white',
    color: 'var(--primary)',
    border: 'none',
    borderRadius: '10px',
    width: '36px',
    height: '36px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow)',
    transition: 'all 0.2s'
};

const emptyStyle = {
    gridColumn: '1 / -1',
    padding: '4rem',
    textAlign: 'center',
    color: 'var(--text-muted)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem'
};

export default Home;
