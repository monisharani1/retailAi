
import React, { useState } from 'react';
import { MOCK_MARTS } from '../constants';
import { SurplusPost } from '../types';

const CommunitySection: React.FC = () => {
  const [surplusPosts, setSurplusPosts] = useState<SurplusPost[]>([
    {
      id: 'sp1',
      martId: 'm1',
      martName: 'Elite Hypermarket',
      productName: 'Organic Tomato Puree (Bulk)',
      units: 500,
      pricePerUnit: 45,
      expiryDate: '2025-03-20',
      postedAt: '2025-01-01'
    },
    {
      id: 'sp2',
      martId: 'm3',
      martName: 'Vishal Mega Mart',
      productName: 'Premium Cotton T-Shirts (M/L)',
      units: 1200,
      pricePerUnit: 180,
      expiryDate: 'N/A',
      postedAt: '2025-01-05'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ name: '', units: 0, price: 0, expiry: '' });

  const handlePostSurplus = (e: React.FormEvent) => {
    e.preventDefault();
    const post: SurplusPost = {
      id: Math.random().toString(36).substr(2, 9),
      martId: 'user-mart',
      martName: 'My Retail Mart',
      productName: newPost.name,
      units: newPost.units,
      pricePerUnit: newPost.price,
      expiryDate: newPost.expiry || 'N/A',
      postedAt: new Date().toISOString().split('T')[0]
    };
    setSurplusPosts([post, ...surplusPosts]);
    setShowForm(false);
    setNewPost({ name: '', units: 0, price: 0, expiry: '' });
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Retailer Exchange Network</h2>
          <p className="text-slate-500">Collaborate with nearby marts to offload surplus or source items.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setShowForm(!showForm)}
            className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2 shadow-lg"
          >
            {showForm ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                Close Form
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                Post Surplus Stock
              </>
            )}
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handlePostSurplus} className="bg-white p-6 rounded-3xl shadow-2xl border border-blue-200 animate-in fade-in zoom-in duration-300">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm">📣</span>
            Submit New Surplus Inventory
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Product Name</label>
              <input 
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Item identifier..."
                value={newPost.name}
                onChange={e => setNewPost({...newPost, name: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Quantity</label>
              <input 
                required
                type="number"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="0"
                value={newPost.units || ''}
                onChange={e => setNewPost({...newPost, units: parseInt(e.target.value) || 0})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">B2B Rate (₹)</label>
              <input 
                required
                type="number"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="₹0.00"
                value={newPost.price || ''}
                onChange={e => setNewPost({...newPost, price: parseInt(e.target.value) || 0})}
              />
            </div>
             <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Expiry Date</label>
              <input 
                type="date"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={newPost.expiry}
                onChange={e => setNewPost({...newPost, expiry: e.target.value})}
              />
            </div>
          </div>
          <button type="submit" className="w-full md:w-auto bg-blue-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30">
            Publish Offer to Network
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-slate-800">Available Wholesale Offers</h3>
            <span className="text-xs font-bold text-slate-400">{surplusPosts.length} Active Listings</span>
          </div>
          {surplusPosts.map(post => (
            <div key={post.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col md:flex-row justify-between items-start md:items-center group">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
                    {post.martName[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-xl">{post.productName}</h4>
                    <p className="text-xs text-slate-500">Retailer: <span className="text-blue-600 font-black">{post.martName}</span></p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-[11px] font-bold text-slate-600 mt-4">
                   <div className="bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-2">
                     <span className="text-slate-400">STOCK:</span> {post.units} Units
                   </div>
                   <div className="bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-2">
                     <span className="text-slate-400">EXPIRY:</span> {post.expiryDate === 'N/A' ? 'N/A' : new Date(post.expiryDate).toLocaleDateString('en-IN')}
                   </div>
                   <div className="bg-slate-50 px-3 py-1.5 rounded-lg flex items-center gap-2">
                     <span className="text-slate-400">POSTED:</span> {new Date(post.postedAt).toLocaleDateString('en-IN')}
                   </div>
                </div>
              </div>
              <div className="text-right mt-6 md:mt-0 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0">
                <p className="text-3xl font-black text-slate-900 mb-3 tracking-tight">₹{post.pricePerUnit}<span className="text-sm font-normal text-slate-400">/unit</span></p>
                <button className="w-full md:w-auto bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-600 transition-all shadow-md">
                  Source Inventory
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Verified Retailers
            </h3>
            <div className="space-y-5">
              {MOCK_MARTS.map(mart => (
                <div key={mart.id} className="group p-1">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 group-hover:bg-white group-hover:border-blue-200 group-hover:shadow-md transition-all flex items-center gap-4 cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-slate-200 flex items-center justify-center font-black text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {mart.name[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{mart.name}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mb-1">{mart.location}</p>
                      <div className="flex items-center gap-1">
                         <span className="text-xs">⭐</span>
                         <span className="text-xs font-black text-slate-700">{mart.rating}</span>
                         <span className="text-[10px] text-slate-400 ml-1">Rating</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-bold hover:border-blue-400 hover:text-blue-500 transition-all">
              Invite More Retailers
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunitySection;
