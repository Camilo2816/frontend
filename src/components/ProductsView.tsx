import { useState } from 'react';
import { getProducts, createProduct, Product } from '../api';

export default function ProductsView() {
    const [products, setProducts] = useState<Product[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // Form state
    const [name, setName] = useState('');
    const [sku, setSku] = useState('');
    const [price, setPrice] = useState<number>(0);

    const loadData = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await createProduct({ name, sku, price });
            // Limpiar form
            setName('');
            setSku('');
            setPrice(0);
            // Recargar tabla
            loadData();
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Products Management</h2>
            {error && <div className="error-banner">{error}</div>}

            <div className="form-card">
                <h3>Create Product</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Name</label>
                        <input value={name} onChange={e => setName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>SKU</label>
                        <input value={sku} onChange={e => setSku(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Price</label>
                        <input type="number" value={price} onChange={e => setPrice(Number(e.target.value))} required />
                    </div>
                    <button type="submit" className="primary">Create Product</button>
                </form>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Product List</h3>
                <button onClick={loadData} className="primary">Load Products</button>
            </div>

            {loading && <p>Loading...</p>}

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>SKU</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.sku}</td>
                            <td>{p.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
