import { useState } from 'react';
import ProductsView from './components/ProductsView';
import InventoryView from './components/InventoryView';
import OrdersView from './components/OrdersView';

type Tab = 'products' | 'inventory' | 'orders';

function App() {
    const [activeTab, setActiveTab] = useState<Tab>('products');

    return (
        <div className="container">
            <h1>Microservices Dashboard</h1>

            <nav>
                <button
                    className={activeTab === 'products' ? 'active' : ''}
                    onClick={() => setActiveTab('products')}
                >
                    Products
                </button>
                <button
                    className={activeTab === 'inventory' ? 'active' : ''}
                    onClick={() => setActiveTab('inventory')}
                >
                    Inventory
                </button>
                <button
                    className={activeTab === 'orders' ? 'active' : ''}
                    onClick={() => setActiveTab('orders')}
                >
                    Orders
                </button>
            </nav>

            <main>
                {activeTab === 'products' && <ProductsView />}
                {activeTab === 'inventory' && <InventoryView />}
                {activeTab === 'orders' && <OrdersView />}
            </main>
        </div>
    );
}

export default App;
