export interface OrderItem {
  id: string;
  name: string;
  price: number;
  weight: number;
  subtotal: number;
}

export interface Order {
  id: string;
  customerName: string;
  datetime: string;
  items: OrderItem[];
  totalAmount: number;
}
