import { useState } from 'react';
import { getInventory, createInventory, InventoryItem } from '../api';

export default function InventoryView() {
    const [items, setItems] = useState<InventoryItem[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // Form state
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState<number>(0);

    const loadData = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getInventory();
            setItems(data);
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
            await createInventory({ product_id: productId, quantity });
            setProductId('');
            setQuantity(0);
            loadData();
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Inventory Management</h2>
            {error && <div className="error-banner">{error}</div>}

            <div className="form-card">
                <h3>Add Inventory</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product ID</label>
                        <input value={productId} onChange={e => setProductId(e.target.value)} required placeholder="Paste Product ID here" />
                    </div>
                    <div className="form-group">
                        <label>Quantity</label>
                        <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required />
                    </div>
                    <button type="submit" className="primary">Add to Inventory</button>
                </form>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Inventory List</h3>
                <button onClick={loadData} className="primary">Load Inventory</button>
            </div>

            {loading && <p>Loading...</p>}

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product ID</th>
                        <th>Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.product_id}</td>
                            <td>{item.quantity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
