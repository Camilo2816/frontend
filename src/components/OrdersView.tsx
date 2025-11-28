import { useState } from 'react';
import { getOrders, createOrder, Order } from '../api';

export default function OrdersView() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // Form state
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [status, setStatus] = useState('PENDING');
    const [itemsJson, setItemsJson] = useState('[\n  { "product_id": "ID_HERE", "quantity": 1 }\n]');

    const loadData = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getOrders();
            setOrders(data);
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
            let parsedItems;
            try {
                parsedItems = JSON.parse(itemsJson);
            } catch (e) {
                throw new Error("Invalid JSON in items field");
            }

            const payload = {
                customer_name: customerName,
                customer_email: customerEmail,
                status,
                items: parsedItems
            };

            await createOrder(payload);

            // Reset form
            setCustomerName('');
            setCustomerEmail('');
            setStatus('PENDING');
            loadData();
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Orders Management</h2>
            {error && <div className="error-banner">{error}</div>}

            <div className="form-card">
                <h3>Create Order</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Customer Name</label>
                        <input value={customerName} onChange={e => setCustomerName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Customer Email</label>
                        <input type="email" value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <select value={status} onChange={e => setStatus(e.target.value)}>
                            <option value="PENDING">PENDING</option>
                            <option value="CONFIRMED">CONFIRMED</option>
                            <option value="CANCELLED">CANCELLED</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Items (JSON Array)</label>
                        <textarea
                            rows={5}
                            value={itemsJson}
                            onChange={e => setItemsJson(e.target.value)}
                            style={{ fontFamily: 'monospace' }}
                        />
                    </div>
                    <button type="submit" className="primary">Create Order</button>
                </form>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Orders List</h3>
                <button onClick={loadData} className="primary">Load Orders</button>
            </div>

            {loading && <p>Loading...</p>}

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr
                            key={order.id}
                            onClick={() => setSelectedOrder(order)}
                            style={{ cursor: 'pointer', background: selectedOrder?.id === order.id ? '#444' : 'transparent' }}
                        >
                            <td>{order.id}</td>
                            <td>{order.customer_name}</td>
                            <td>{order.customer_email}</td>
                            <td>{order.status}</td>
                            <td>${order.total_amount}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {selectedOrder && (
                <div className="details-panel">
                    <h3>Order Details (ID: {selectedOrder.id})</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Product ID</th>
                                <th>Quantity</th>
                                <th>Unit Price</th>
                                <th>Total Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {selectedOrder.items.map((item, idx) => (
                                <tr key={idx}>
                                    <td>{item.product_id}</td>
                                    <td>{item.quantity}</td>
                                    <td>${item.unit_price}</td>
                                    <td>${item.total_price}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
