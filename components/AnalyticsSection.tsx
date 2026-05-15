
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Product, StockStatus } from '../types';

interface Props {
  products: Product[];
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

const AnalyticsSection: React.FC<Props> = ({ products }) => {
  const currentDate = new Date().toLocaleDateString('en-IN');

  const stockByStatus = useMemo(() => {
    const data = [
      { name: StockStatus.FAST_MOVING, value: 0 },
      { name: StockStatus.STABLE, value: 0 },
      { name: StockStatus.SLOW, value: 0 },
      { name: StockStatus.AT_RISK, value: 0 }
    ];
    products.forEach(p => {
      const entry = data.find(d => d.name === p.status);
      if (entry) entry.value += p.stockUnits;
    });
    return data;
  }, [products]);

  const riskProducts = useMemo(() => {
    return products.filter(p => p.status === StockStatus.AT_RISK);
  }, [products]);

  const topSellers = useMemo(() => {
    return [...products]
      .sort((a, b) => (b.initialStock - b.stockUnits) - (a.initialStock - a.stockUnits))
      .filter(p => (p.initialStock - p.stockUnits) > 0)
      .slice(0, 5);
  }, [products]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Total Inventory Value" value={`₹${products.reduce((acc, p) => acc + (p.stockUnits * p.costPrice), 0).toLocaleString()}`} icon="💰" />
        <MetricCard title="At Risk Units" value={products.filter(p => p.status === StockStatus.AT_RISK).reduce((acc, p) => acc + p.stockUnits, 0).toString()} icon="⚠️" />
        <MetricCard title="Fast Moving SKU's" value={products.filter(p => p.status === StockStatus.FAST_MOVING).length.toString()} icon="📈" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-[450px]">
          <h3 className="text-lg font-bold mb-2 text-slate-800">Inventory Status Composition</h3>
          <p className="text-xs text-slate-500 mb-6 italic">Visualizing current stock volume distribution across health profiles.</p>
          <ResponsiveContainer width="100%" height="75%">
            <PieChart>
              <Pie data={stockByStatus} innerRadius={70} outerRadius={90} paddingAngle={5} dataKey="value">
                {stockByStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" align="center" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-[450px] overflow-y-auto">
          <h3 className="text-lg font-bold mb-2 text-slate-800">High Velocity Items (Best Sold)</h3>
          <p className="text-xs text-slate-500 mb-6 italic">Products showing high turnover since their loading date.</p>
          <div className="space-y-3">
            {topSellers.map(p => {
              const sold = p.initialStock - p.stockUnits;
              return (
                <div key={p.id} className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-emerald-900">{p.name}</h4>
                    <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded">SOLD: {sold}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-y-2 text-[11px] text-emerald-800 font-medium">
                    <div className="flex flex-col">
                      <span className="text-emerald-600/60 uppercase text-[9px] font-black">Loading Date</span>
                      {new Date(p.addedAt).toLocaleDateString('en-IN')}
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-emerald-600/60 uppercase text-[9px] font-black">Today's Date</span>
                      {currentDate}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-emerald-600/60 uppercase text-[9px] font-black">Initial Stock</span>
                      {p.initialStock} Units
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-emerald-600/60 uppercase text-[9px] font-black">Remaining Left</span>
                      {p.stockUnits} Units
                    </div>
                  </div>
                  <div className="w-full bg-emerald-200 h-1 rounded-full overflow-hidden mt-1">
                    <div className="bg-emerald-600 h-full" style={{ width: `${(sold / p.initialStock) * 100}%` }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold mb-2 text-slate-800">Critical Performance Timeline (At Risk)</h3>
        <p className="text-xs text-slate-500 mb-6 italic">Tracking slow-moving items with high stock levels nearing expiry.</p>
        {riskProducts.length === 0 ? (
          <p className="text-slate-500 italic p-4 text-center">No high-risk inventory detected. Stock is moving healthy.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {riskProducts.map(p => {
              const sold = p.initialStock - p.stockUnits;
              return (
                <div key={p.id} className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex flex-col gap-3">
                  <div className="flex justify-between items-start border-b border-rose-200 pb-2">
                    <div>
                      <h4 className="font-bold text-rose-900">{p.name}</h4>
                      <p className="text-[10px] text-rose-700 font-black uppercase">Expires: {new Date(p.expiryDate).toLocaleDateString('en-IN')}</p>
                    </div>
                    <div className="text-right">
                       <span className="text-[10px] font-black text-rose-400 block mb-1">UNITS SOLD</span>
                       <span className="text-lg font-black text-rose-600">{sold}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-2 text-[11px] text-rose-800">
                    <div className="flex flex-col">
                      <span className="text-rose-400 uppercase text-[9px] font-bold">Loaded</span>
                      <span className="font-bold">{new Date(p.addedAt).toLocaleDateString('en-IN')}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-rose-400 uppercase text-[9px] font-bold">Today</span>
                      <span className="font-bold">{currentDate}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-rose-400 uppercase text-[9px] font-bold">Initial</span>
                      <span className="font-bold">{p.initialStock}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-rose-400 uppercase text-[9px] font-bold">Left</span>
                      <span className="font-bold text-rose-600 underline decoration-2">{p.stockUnits}</span>
                    </div>
                  </div>
                  <div className="text-xs font-bold text-rose-700 bg-rose-100 p-2 rounded-lg text-center">
                    Liquidation Strategy Required: Expiry in {Math.ceil((new Date(p.expiryDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24))} Days
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ title: string; value: string; icon: string }> = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
    <div className="text-3xl bg-slate-50 w-12 h-12 flex items-center justify-center rounded-xl">{icon}</div>
  </div>
);

export default AnalyticsSection;
