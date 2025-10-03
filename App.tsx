import React, { useState } from 'react';
import { DataProvider } from './context/DataContext';
import Header from './components/Header';
import SalesPage from './components/SalesPage';
import InventoryPage from './components/InventoryPage';
import ExpensesPage from './components/ExpensesPage';
import SettingsPage from './components/SettingsPage';
import InvoicePage from './components/InvoicePage';
import { Page } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.Sales);

  const renderPage = () => {
    switch (activePage) {
      case Page.Sales:
        return <SalesPage />;
      case Page.Invoice:
        return <InvoicePage />;
      case Page.Inventory:
        return <InventoryPage />;
      case Page.Expenses:
        return <ExpensesPage />;
      case Page.Settings:
        return <SettingsPage />;
      default:
        return <SalesPage />;
    }
  };

  return (
    <DataProvider>
      <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
        <Header activePage={activePage} setActivePage={setActivePage} />
        <main className="flex-grow p-4 sm:p-6 md:p-8">
          {renderPage()}
        </main>
      </div>
    </DataProvider>
  );
};

export default App;