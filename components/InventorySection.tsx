
import React, { useState } from 'react';
import { Product, StockStatus } from '../types';
import StrategyDisplay from './StrategyDisplay';
import { validateAndGenerateStrategy } from '../services/geminiService';

interface Props {
  products: Product[];
}

const InventorySection: React.FC<Props> = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const getStatusColor = (status: StockStatus) => {
    switch (status) {
      case StockStatus.FAST_MOVING: return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case StockStatus.STABLE: return 'bg-blue-100 text-blue-800 border-blue-200';
      case StockStatus.SLOW: return 'bg-amber-100 text-amber-800 border-amber-200';
      case StockStatus.AT_RISK: return 'bg-rose-100 text-rose-800 border-rose-200';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const handleViewStrategy = async (p: Product) => {
    if (p.strategy) {
      setSelectedProduct(p);
      return;
    }

    setLoadingId(p.id);
    try {
      const result = await validateAndGenerateStrategy(p);
      if (result.strategy) {
        p.strategy = result.strategy; // Mutating for simple local state in this case
        setSelectedProduct(p);
      } else {
        alert("Could not generate strategy for this product.");
      }
    } catch (err) {
      alert("AI Service error. Please try again.");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">Master Inventory Control</h2>
          <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
             <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Fast Moving</div>
             <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500"></span> High Risk</div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase tracking-wider font-black">
              <tr>
                <th className="px-6 py-4">Product Sku</th>
                <th className="px-6 py-4">Sector</th>
                <th className="px-6 py-4">Health Status</th>
                <th className="px-6 py-4 text-right">Units</th>
                <th className="px-6 py-4 text-right">M.R.P</th>
                <th className="px-6 py-4 text-center">AI Insights</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-800">{p.name}</div>
                    <div className="text-[10px] text-slate-400">ID: {p.id.toUpperCase()}</div>
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-slate-500">{p.category}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-[9px] font-black border ${getStatusColor(p.status)}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 text-right font-mono">{p.stockUnits}</td>
                  <td className="px-6 py-4 text-sm text-slate-800 font-bold text-right">₹{p.sellingPrice.toLocaleString()}</td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      disabled={loadingId !== null}
                      onClick={() => handleViewStrategy(p)}
                      className="bg-slate-900 text-white px-4 py-1.5 rounded-lg font-bold text-[10px] transition-all hover:bg-blue-600 disabled:opacity-50"
                    >
                      {loadingId === p.id ? 'Thinking...' : 'VIEW STRATEGY'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedProduct && selectedProduct.strategy && (
        <div className="relative animate-in fade-in slide-in-from-bottom-6 duration-300">
          <div className="absolute -top-3 left-6 px-4 py-1 bg-slate-900 text-white text-[10px] font-black rounded-full z-10">
            ACTIVE AI ANALYSIS
          </div>
          <button 
            onClick={() => setSelectedProduct(null)}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-md text-slate-400 hover:text-rose-500 transition-colors border border-slate-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <StrategyDisplay strategy={selectedProduct.strategy} product={selectedProduct} />
        </div>
      )}
    </div>
  );
};

export default InventorySection;
