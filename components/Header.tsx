import React from 'react';
import { Page } from '../types';
import { SalesIcon, InventoryIcon, ExpensesIcon, SettingsIcon, InvoiceIcon } from './icons/Icons';

interface HeaderProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
  const navItems = [
    { id: Page.Sales, label: 'المبيعات', icon: <SalesIcon /> },
    { id: Page.Invoice, label: 'الفاتورة', icon: <InvoiceIcon /> },
    { id: Page.Inventory, label: 'المخازن', icon: <InventoryIcon /> },
    { id: Page.Expenses, label: 'المصروفات', icon: <ExpensesIcon /> },
    { id: Page.Settings, label: 'الإعدادات', icon: <SettingsIcon /> },
  ];

  return (
    <header className="bg-gray-800 shadow-lg">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-cyan-400">نظام المبيعات</h1>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4 space-x-reverse">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    activePage === item.id
                      ? 'bg-cyan-500 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="md:hidden">
             {/* Mobile menu could be implemented here */}
          </div>
        </div>
        <div className="md:hidden flex overflow-x-auto py-2">
            {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    activePage === item.id
                      ? 'bg-cyan-500 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;