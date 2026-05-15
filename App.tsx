
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import { Product, Category, AIStrategy, StockStatus } from './types';
import { CATEGORIES, INITIAL_PRODUCTS } from './constants';
import { validateAndGenerateStrategy } from './services/geminiService';
import StrategyDisplay from './components/StrategyDisplay';
import InventorySection from './components/InventorySection';
import AnalyticsSection from './components/AnalyticsSection';
import CommunitySection from './components/CommunitySection';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('input');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isLoading, setIsLoading] = useState(false);
  const [latestStrategy, setLatestStrategy] = useState<AIStrategy | null>(null);
  const [latestProduct, setLatestProduct] = useState<Product | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: Category.FOOD,
    costPrice: 0,
    sellingPrice: 0,
    expiryDate: '',
    stockUnits: 0,
    salesUpdates: ''
  });

  const determineStatus = (expiryDate: string, stock: number): StockStatus => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 60) return StockStatus.AT_RISK;
    if (stock > 150) return StockStatus.STABLE;
    if (stock < 30) return StockStatus.FAST_MOVING;
    return StockStatus.STABLE;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (validationError) setValidationError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLatestStrategy(null);
    setValidationError(null);

    const productDraft: Partial<Product> = {
      name: formData.name,
      category: formData.category,
      costPrice: Number(formData.costPrice),
      sellingPrice: Number(formData.sellingPrice),
      expiryDate: formData.expiryDate,
      stockUnits: Number(formData.stockUnits),
      salesUpdates: formData.salesUpdates
    };

    try {
      const result = await validateAndGenerateStrategy(productDraft);
      
      if (!result.isValid) {
        setValidationError(`REJECTED: ${result.error || "Input does not appear to be a valid retail product. Please enter a specific grocery, appliance, or retail item."}`);
        setIsLoading(false);
        return;
      }

      const newProduct: Product = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name,
        category: formData.category,
        costPrice: Number(formData.costPrice),
        sellingPrice: Number(formData.sellingPrice),
        expiryDate: formData.expiryDate,
        stockUnits: Number(formData.stockUnits),
        initialStock: Number(formData.stockUnits), // Recorded at entry for tracking sales velocity
        salesUpdates: formData.salesUpdates,
        status: determineStatus(formData.expiryDate, Number(formData.stockUnits)),
        addedAt: new Date().toISOString().split('T')[0],
        strategy: result.strategy
      };

      setProducts(prev => [newProduct, ...prev]);
      setLatestProduct(newProduct);
      setLatestStrategy(result.strategy || null);
      
      setFormData({
        name: '',
        category: Category.FOOD,
        costPrice: 0,
        sellingPrice: 0,
        expiryDate: '',
        stockUnits: 0,
        salesUpdates: ''
      });
    } catch (error) {
      setValidationError("An error occurred during AI analysis. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 ml-64 p-10 max-w-7xl">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              {activeTab === 'input' && 'Intelligent Product Entry'}
              {activeTab === 'inventory' && 'Inventory Dashboard'}
              {activeTab === 'analytics' && 'Decision Analytics'}
              {activeTab === 'community' && 'Collaboration Hub'}
            </h1>
            <p className="text-slate-500 mt-2 text-lg">
              {activeTab === 'input' && 'Analyze stock impact and generate AI-driven liquidation strategies.'}
              {activeTab === 'inventory' && 'Monitor all SKUs and revisit active AI strategies.'}
              {activeTab === 'analytics' && 'Data-driven insights into your retail performance and risks.'}
              {activeTab === 'community' && 'Partner with other marts to optimize ecosystem wastage.'}
            </p>
          </div>
          <div className="text-right">
             <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Active Session</div>
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="font-bold text-slate-700">Main Warehouse • India</span>
             </div>
          </div>
        </header>

        {activeTab === 'input' && (
          <div className="space-y-10">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
              <div className="px-8 py-6 bg-slate-900 text-white flex justify-between items-center">
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                  Product Configuration
                </h2>
                <div className="flex items-center gap-2 px-3 py-1 bg-slate-800 rounded-full border border-slate-700">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Gemini 3 Pro + Flash Validation</span>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="p-8">
                {validationError && (
                  <div className="mb-8 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
                    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
                    <span className="text-sm font-bold">{validationError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  <FormGroup label="Product Name" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g. Amul Butter 500g" required />
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Product Category</label>
                    <select 
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    >
                      {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>

                  <FormGroup label="Cost Price (₹)" name="costPrice" type="number" value={formData.costPrice.toString()} onChange={handleInputChange} required />
                  <FormGroup label="Selling Price (₹)" name="sellingPrice" type="number" value={formData.sellingPrice.toString()} onChange={handleInputChange} required />
                  <FormGroup label="Expiry Date" name="expiryDate" type="date" value={formData.expiryDate} onChange={handleInputChange} required />
                  <FormGroup label="Stock Units" name="stockUnits" type="number" value={formData.stockUnits.toString()} onChange={handleInputChange} required />
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Sales Updates / Market Insights (Optional)</label>
                  <textarea 
                    name="salesUpdates"
                    value={formData.salesUpdates}
                    onChange={handleInputChange}
                    placeholder="e.g. Last week sales were slow; customers preferred bulk packs."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none h-24 transition-all"
                  />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 max-w-md italic">Note: The AI auditor will verify if the entered name corresponds to a real-world supermarket product.</p>
                  <button 
                    disabled={isLoading}
                    type="submit" 
                    className={`px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:-translate-y-0.5 transition-all flex items-center gap-3 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        AI Processing...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        Run Retail Intelligence
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {latestStrategy && latestProduct && (
              <StrategyDisplay strategy={latestStrategy} product={latestProduct} />
            )}
          </div>
        )}

        {activeTab === 'inventory' && (
          <InventorySection products={products} />
        )}
        {activeTab === 'analytics' && <AnalyticsSection products={products} />}
        {activeTab === 'community' && <CommunitySection />}
      </main>
    </div>
  );
};

const FormGroup: React.FC<{ label: string; name: string; value: string; onChange: any; type?: string; placeholder?: string; required?: boolean }> = ({ label, name, value, onChange, type = 'text', placeholder, required }) => (
  <div className="space-y-2">
    <label className="text-sm font-bold text-slate-700">{label}</label>
    <input 
      required={required}
      name={name}
      type={type}
      value={value === '0' && type === 'number' ? '' : value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
    />
  </div>
);

export default App;
