
import React from 'react';
import { AIStrategy, Product } from '../types';

interface Props {
  strategy: AIStrategy;
  product: Product;
}

const StrategyDisplay: React.FC<Props> = ({ strategy, product }) => {
  return (
    <div className="animate-in slide-in-from-bottom duration-500">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6 text-blue-800">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          <h3 className="text-xl font-bold">AI Strategy for {product.name}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <StrategyCard title="Discounts" content={strategy.discountStructure} icon="🏷️" />
          <StrategyCard title="Combo Ideas" content={strategy.comboOffers} icon="🎁" />
          <StrategyCard title="Placement" content={strategy.shelfPlacement} icon="🛒" />
          <StrategyCard title="Targeting" content={strategy.targeting} icon="👥" />
          <StrategyCard title="Urgency" content={strategy.urgencyOffers} icon="⚡" />
          
          <div className={`p-4 rounded-xl border-2 flex flex-col justify-between ${strategy.reorderRecommendation === 'Yes' ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'}`}>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-slate-700">Reorder Advice</span>
                <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${strategy.reorderRecommendation === 'Yes' ? 'bg-green-600 text-white' : 'bg-amber-600 text-white'}`}>
                  {strategy.reorderRecommendation}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed italic">"{strategy.reasoning}"</p>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-500">Suggested Units:</span>
              <span className="text-lg font-bold text-slate-800">{strategy.suggestedQuantity}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StrategyCard: React.FC<{ title: string; content: string; icon: string }> = ({ title, content, icon }) => (
  <div className="p-4 bg-white rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-2 mb-2">
      <span className="text-lg">{icon}</span>
      <h4 className="font-bold text-slate-700">{title}</h4>
    </div>
    <p className="text-sm text-slate-600 leading-relaxed">{content}</p>
  </div>
);

export default StrategyDisplay;
