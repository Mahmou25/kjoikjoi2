export interface Product {
  id: string;
  name: string;
  stock: number;
  price: number;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

export interface Invoice {
  id: string;
  date: string;
  items: InvoiceItem[];
  total: number;
}

export interface AppState {
  products: Product[];
  expenses: Expense[];
  invoices: Invoice[];
}

export enum Page {
  Sales = 'sales',
  Invoice = 'invoice',
  Inventory = 'inventory',
  Expenses = 'expenses',
  Settings = 'settings',
}