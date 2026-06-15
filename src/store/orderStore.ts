import { create } from "zustand";
import type { Order, OrderItem } from "@/types";

const STORAGE_KEY = "vegetable-orders";
const CUSTOMERS_KEY = "vegetable-customers";
const VEGGIES_KEY = "vegetable-veggies";

function loadOrders(): Order[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function loadCustomers(): string[] {
  try {
    const data = localStorage.getItem(CUSTOMERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCustomers(customers: string[]) {
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
}

function addCustomer(name: string) {
  if (!name.trim()) return;
  const customers = loadCustomers();
  if (!customers.includes(name.trim())) {
    customers.unshift(name.trim());
    saveCustomers(customers);
  }
}

function loadVeggies(): string[] {
  try {
    const data = localStorage.getItem(VEGGIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveVeggies(veggies: string[]) {
  localStorage.setItem(VEGGIES_KEY, JSON.stringify(veggies));
}

function addVeggie(name: string) {
  if (!name.trim()) return;
  const veggies = loadVeggies();
  if (!veggies.includes(name.trim())) {
    veggies.unshift(name.trim());
    saveVeggies(veggies);
  }
}

function saveOrders(orders: Order[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

let nextId = 1;
function genId() {
  return `id_${Date.now()}_${nextId++}`;
}

interface OrderStore {
  orders: Order[];
  currentItems: OrderItem[];
  customerName: string;
  savedCustomers: string[];
  savedVeggies: string[];

  setCustomerName: (name: string) => void;
  addItem: (name: string, price: number, weight: number) => void;
  updateItem: (id: string, name: string, price: number, weight: number) => void;
  removeItem: (id: string) => void;
  clearCurrent: () => void;
  submitOrder: () => void;
  deleteOrder: (id: string) => void;
  deleteCustomer: (name: string) => void;
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: loadOrders(),
  currentItems: [],
  customerName: "",
  savedCustomers: loadCustomers(),
  savedVeggies: loadVeggies(),

  setCustomerName: (name) => set({ customerName: name }),

  addItem: (name, price, weight) => {
    const subtotal = Math.round(price * weight * 100) / 100;
    const item: OrderItem = { id: genId(), name, price, weight, subtotal };
    addVeggie(name);
    set((state) => ({ currentItems: [...state.currentItems, item], savedVeggies: loadVeggies() }));
  },

  updateItem: (id, name, price, weight) => {
    const subtotal = Math.round(price * weight * 100) / 100;
    set((state) => ({
      currentItems: state.currentItems.map((item) =>
        item.id === id ? { ...item, name, price, weight, subtotal } : item
      ),
    }));
  },

  removeItem: (id) => {
    set((state) => ({
      currentItems: state.currentItems.filter((item) => item.id !== id),
    }));
  },

  clearCurrent: () => set({ currentItems: [], customerName: "" }),

  submitOrder: () => {
    const { currentItems, customerName } = get();
    if (currentItems.length === 0) return;

    const trimmedName = customerName.trim();
    const totalAmount = Math.round(
      currentItems.reduce((sum, item) => sum + item.subtotal, 0) * 100
    ) / 100;

    const order: Order = {
      id: genId(),
      customerName: trimmedName,
      datetime: new Date().toISOString(),
      items: [...currentItems],
      totalAmount,
    };

    if (trimmedName) {
      addCustomer(trimmedName);
    }

    const newOrders = [order, ...get().orders];
    saveOrders(newOrders);
    set({ orders: newOrders, currentItems: [], customerName: "", savedCustomers: loadCustomers() });
  },

  deleteOrder: (id) => {
    const newOrders = get().orders.filter((o) => o.id !== id);
    saveOrders(newOrders);
    set({ orders: newOrders });
  },

  deleteCustomer: (name) => {
    const customers = get().savedCustomers.filter((c) => c !== name);
    saveCustomers(customers);
    set({ savedCustomers: customers });
  },
}));
