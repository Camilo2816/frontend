export const API_BASE = "";

// --- Tipos ---

export interface Product {
    id: string;
    name: string;
    sku: string;
    price: number;
}

export interface InventoryItem {
    id: string;
    product_id: string;
    quantity: number;
}

export interface OrderItem {
    id?: number;
    product_id: string;
    quantity: number;
    unit_price?: number;
    total_price?: number;
}

export interface Order {
    id: number;
    customer_name: string;
    customer_email: string;
    status: string;
    total_amount: number;
    created_at?: string;
    items: OrderItem[];
}

// --- Helpers ---

async function handleResponse(response: Response) {
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Error ${response.status}: ${text}`);
    }
    // Si es 204 No Content, retornamos null
    if (response.status === 204) return null;
    return response.json();
}

// --- Products ---
export const getProducts = () => fetch(`${API_BASE}/products`).then(handleResponse);
export const createProduct = (data: Omit<Product, 'id'>) =>
    fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(handleResponse);

// --- Inventory ---
export const getInventory = () => fetch(`${API_BASE}/inventory`).then(handleResponse);
export const createInventory = (data: { product_id: string; quantity: number }) =>
    fetch(`${API_BASE}/inventory`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(handleResponse);

// --- Orders ---
// Nota: Orders tiene trailing slash según especificación
export const getOrders = () => fetch(`${API_BASE}/orders/`).then(handleResponse);
export const createOrder = (data: Partial<Order>) =>
    fetch(`${API_BASE}/orders/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(handleResponse);
