import React, { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import type { AppState } from '../types';
import { ExportIcon, ImportIcon } from './icons/Icons';

const SettingsPage: React.FC = () => {
    const { products, expenses, invoices, importData } = useData();
    const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const showNotification = (message: string, type: 'success' | 'error') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 4000);
    };

    const handleExport = () => {
        const data: AppState = { products, expenses, invoices };
        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        const date = new Date().toISOString().slice(0, 10);
        link.download = `sales-backup-${date}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showNotification('تم تصدير البيانات بنجاح!', 'success');
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const text = e.target?.result;
                    if (typeof text === 'string') {
                        const parsedData = JSON.parse(text);
                        if (importData(parsedData)) {
                            showNotification('تم استيراد البيانات بنجاح!', 'success');
                        } else {
                            throw new Error('Invalid data structure');
                        }
                    }
                } catch (error) {
                    showNotification('فشل استيراد البيانات. الملف غير صالح أو تالف.', 'error');
                }
            };
            reader.readAsText(file);
        }
        // Reset file input to allow importing the same file again
        if(event.target) {
            event.target.value = '';
        }
    };

    return (
        <div className="container mx-auto max-w-2xl">
            {notification && (
                 <div className={`fixed top-20 right-5 text-white px-6 py-3 rounded-lg shadow-xl ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
                    {notification.message}
                </div>
            )}

            <h2 className="text-3xl font-bold text-white mb-8">الإعدادات والنسخ الاحتياطي</h2>
            
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg space-y-8">
                <div>
                    <h3 className="text-xl font-semibold mb-2">النسخ الاحتياطي للبيانات (تصدير)</h3>
                    <p className="text-gray-400 mb-4">
                        احفظ نسخة من جميع بياناتك (المنتجات، المخزون، المصروفات، الفواتير) في ملف واحد. يمكنك استخدام هذا الملف لاستعادة بياناتك لاحقاً أو نقلها إلى جهاز آخر.
                    </p>
                    <button onClick={handleExport} className="w-full flex justify-center items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                        <ExportIcon />
                        تصدير البيانات الآن
                    </button>
                </div>

                <div className="border-t border-gray-700 my-8"></div>
                
                <div>
                    <h3 className="text-xl font-semibold mb-2">استعادة البيانات (استيراد)</h3>
                    <p className="text-gray-400 mb-4">
                        اختر ملف نسخ احتياطي لاستعادة بياناتك. <strong className="text-yellow-400">تحذير: هذه العملية ستقوم بالكتابة فوق جميع البيانات الحالية.</strong>
                    </p>
                    <button onClick={handleImportClick} className="w-full flex justify-center items-center gap-3 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                        <ImportIcon />
                        استيراد البيانات من ملف
                    </button>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".json"
                    />
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;