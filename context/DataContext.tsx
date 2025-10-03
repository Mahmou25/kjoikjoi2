import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { AppState, Product, Expense, Invoice, InvoiceItem } from '../types';

const initialProducts: Product[] = [
  { id: '1', name: 'لابتوب Dell XPS 15', stock: 15, price: 6500 },
  { id: '2', name: 'شاشة Samsung Odyssey G7', stock: 22, price: 2800 },
  { id: '3', name: 'لوحة مفاتيح Logitech MX', stock: 40, price: 450 },
  { id: '4', name: 'ماوس Razer Viper', stock: 35, price: 300 },
  { id: '5', name: 'طابعة HP LaserJet Pro', stock: 12, price: 1200 },
  { id: '6', name: 'قرص صلب SSD 1TB', stock: 50, price: 400 },
];

const initialExpenses: Expense[] = [
    { id: '1', description: 'فاتورة كهرباء', amount: 350, date: new Date().toISOString() },
    { id: '2', description: 'إيجار المحل', amount: 2500, date: new Date().toISOString() },
];

const initialState: AppState = {
  products: initialProducts,
  expenses: initialExpenses,
  invoices: [],
};

interface DataContextType extends AppState {
  sellProduct: (productId: string) => void;
  updateProduct: (product: Product) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  deleteProduct: (productId: string) => void;
  addExpense: (expense: Omit<Expense, 'id' | 'date'>) => void;
  deleteExpense: (expenseId: string) => void;
  addInvoice: (items: {productId: string; quantity: number}[]) => void;
  importData: (data: AppState) => boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [appState, setAppState] = useLocalStorage<AppState>('sales-app-data', initialState);

  const sellProduct = (productId: string) => {
    setAppState(prevState => ({
      ...prevState,
      products: prevState.products.map(p =>
        p.id === productId && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p
      ),
    }));
  };

  const updateProduct = (updatedProduct: Product) => {
    setAppState(prevState => ({
      ...prevState,
      products: prevState.products.map(p => p.id === updatedProduct.id ? updatedProduct : p),
    }));
  };

  const addProduct = (newProduct: Omit<Product, 'id'>) => {
    setAppState(prevState => ({
      ...prevState,
      products: [...prevState.products, { ...newProduct, id: new Date().getTime().toString() }],
    }));
  };
  
  const deleteProduct = (productId: string) => {
    setAppState(prevState => ({
        ...prevState,
        products: prevState.products.filter(p => p.id !== productId)
    }));
  };


  const addExpense = (newExpense: Omit<Expense, 'id' | 'date'>) => {
    setAppState(prevState => ({
      ...prevState,
      expenses: [...prevState.expenses, { ...newExpense, id: new Date().getTime().toString(), date: new Date().toISOString() }],
    }));
  };
  
  const deleteExpense = (expenseId: string) => {
    setAppState(prevState => ({
        ...prevState,
        expenses: prevState.expenses.filter(e => e.id !== expenseId)
    }));
  };
  
  const addInvoice = (items: {productId: string; quantity: number}[]) => {
    setAppState(prevState => {
        const newProducts = [...prevState.products];
        const invoiceItems: InvoiceItem[] = [];
        let total = 0;

        for (const item of items) {
            const productIndex = newProducts.findIndex(p => p.id === item.productId);
            if (productIndex !== -1) {
                const product = newProducts[productIndex];
                const newStock = product.stock - item.quantity;
                if (newStock >= 0) {
                    newProducts[productIndex] = { ...product, stock: newStock };
                    invoiceItems.push({
                        productId: product.id,
                        productName: product.name,
                        quantity: item.quantity,
                        price: product.price,
                    });
                    total += product.price * item.quantity;
                }
            }
        }
        
        if(invoiceItems.length === 0) return prevState;

        const newInvoice: Invoice = {
            id: new Date().getTime().toString(),
            date: new Date().toISOString(),
            items: invoiceItems,
            total: total,
        };

        return {
            ...prevState,
            products: newProducts,
            invoices: [newInvoice, ...prevState.invoices],
        };
    });
  };

  const importData = (data: AppState): boolean => {
    if (data && Array.isArray(data.products) && Array.isArray(data.expenses)) {
      const dataToImport = {
          products: data.products || [],
          expenses: data.expenses || [],
          invoices: data.invoices || [],
      };
      setAppState(dataToImport);
      return true;
    }
    return false;
  };

  const value = {
    ...appState,
    sellProduct,
    updateProduct,
    addProduct,
    deleteProduct,
    addExpense,
    deleteExpense,
    addInvoice,
    importData,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};