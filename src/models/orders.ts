// interface buat barang yang di pesan
export interface OrderItem{
    productId: number,
    productPrice: number
    quantity: number,
    subtotal: number,
}

// interface u/ list pesanan
export interface Order {
    orderId: number,
    items: OrderItem[],
    total: number
}

export const orders: Order[] = []