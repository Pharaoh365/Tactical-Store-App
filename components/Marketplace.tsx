import React, { useState } from 'react';
import { MARKET_ITEMS } from '../constants';
import { MarketItem } from '../types';
import { Badge, GlassPanel, SectionHeader, TacticalButton, LoadingSpinner } from './TacticalUI';
import { ShoppingCart, Lock, ShieldCheck, Truck, Scale, AlertTriangle, X, Check } from 'lucide-react';
import { playSound, triggerHaptic } from '../services/feedbackService';
import { IdentityManager, LegalComplianceService, ComplianceResult } from '../services/nexusCore';

// Detail Overlay Component (Mini-App View)
const ProductDetailOverlay: React.FC<{ item: MarketItem; onClose: () => void }> = ({ item, onClose }) => {
  const [purchaseStage, setPurchaseStage] = useState<'IDLE' | 'CHECKING' | 'CONFIRM' | 'SUCCESS' | 'BLOCKED'>('IDLE');
  const [complianceResult, setComplianceResult] = useState<ComplianceResult | null>(null);

  const initiatePurchase = async () => {
    playSound('click');
    setPurchaseStage('CHECKING');
    
    const user = await IdentityManager.getInstance().authenticate();
    const result = await LegalComplianceService.validatePurchase(item, user.jurisdiction);
    
    setComplianceResult(result);
    
    if (result.allowed) {
        playSound('success');
        triggerHaptic('success');
        setPurchaseStage('CONFIRM');
    } else {
        playSound('error');
        triggerHaptic('heavy');
        setPurchaseStage('BLOCKED');
    }
  };

  const confirmTransaction = async () => {
      setPurchaseStage('SUCCESS');
      await IdentityManager.getInstance().updateCredits(-item.price);
      playSound('equip');
      triggerHaptic('heavy');
      setTimeout(onClose, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
        <GlassPanel className="w-full max-w-4xl h-[80vh] flex flex-col md:flex-row overflow-hidden relative border-[var(--color-primary)]">
            <button onClick={onClose} className="absolute top-4 right-4 z-10 text-slate-400 hover:text-white"><X /></button>
            
            {/* Product Image */}
            <div className="w-full md:w-1/2 bg-slate-900/50 relative">
               <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
               <img src={item.image} className="w-full h-full object-cover p-12 mix-blend-normal" />
               <div className="absolute bottom-6 left-6 flex gap-2">
                   <Badge text={item.category} />
                   <Badge text={item.rarity} color={item.rarity === 'LEGENDARY' ? 'bg-amber-500' : 'bg-cyan-600'} />
               </div>
            </div>

            {/* Transaction Interface */}
            <div className="w-full md:w-1/2 p-8 flex flex-col bg-slate-950/90 relative">
               <div className="flex-1">
                   <h2 className="text-3xl font-black uppercase text-white mb-2 tracking-tighter">{item.name}</h2>
                   <div className="text-2xl font-mono-tech text-[var(--color-primary)] mb-6">{item.price} CR</div>
                   
                   <div className="space-y-6">
                        {/* Specs Grid */}
                        <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                            {item.specs && Object.entries(item.specs).map(([key, val]) => (
                                <div key={key}>
                                    <div className="text-xs text-slate-500 uppercase font-mono-tech">{key}</div>
                                    <div className="text-white font-bold">{val}</div>
                                </div>
                            ))}
                        </div>

                        {/* Compliance Info */}
                        <div className="bg-slate-900 p-4 border border-slate-800 rounded-sm">
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center gap-2">
                                <Scale size={14} /> Legal Compliance
                            </h4>
                            <div className="space-y-2 text-xs font-mono-tech">
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${item.compliance.requiresFFL ? 'bg-amber-500' : 'bg-slate-600'}`}></div>
                                    <span className={item.compliance.requiresFFL ? 'text-amber-500' : 'text-slate-500'}>
                                        {item.compliance.requiresFFL ? 'FFL TRANSFER REQUIRED' : 'DIRECT SHIPPING ELIGIBLE'}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${item.compliance.exportControlled ? 'bg-red-500' : 'bg-green-500'}`}></div>
                                    <span className={item.compliance.exportControlled ? 'text-red-500' : 'text-slate-500'}>
                                        {item.compliance.exportControlled ? 'ITAR RESTRICTED (NO EXPORT)' : 'GLOBAL EXPORT OK'}
                                    </span>
                                </div>
                            </div>
                        </div>
                   </div>
               </div>

               {/* Action Area */}
               <div className="mt-8 border-t border-white/10 pt-6">
                   {purchaseStage === 'IDLE' && (
                       <TacticalButton onClick={initiatePurchase} fullWidth size="lg">
                           INITIATE ACQUISITION
                       </TacticalButton>
                   )}

                   {purchaseStage === 'CHECKING' && (
                       <div className="flex flex-col items-center gap-2 py-4">
                           <LoadingSpinner />
                           <span className="text-xs font-mono-tech text-[var(--color-primary)]">VERIFYING JURISDICTION LAWS...</span>
                       </div>
                   )}

                   {purchaseStage === 'BLOCKED' && complianceResult && (
                       <div className="bg-red-500/10 border border-red-500/50 p-4 flex gap-3 items-start">
                           <AlertTriangle className="text-red-500 shrink-0" />
                           <div>
                               <h4 className="font-bold text-red-500">TRANSACTION DENIED</h4>
                               <p className="text-xs text-slate-300 mt-1">{complianceResult.message}</p>
                               <div className="text-[10px] font-mono-tech text-red-400 mt-2">ERR_CODE: {complianceResult.code}</div>
                           </div>
                       </div>
                   )}

                   {purchaseStage === 'CONFIRM' && complianceResult && (
                       <div className="space-y-4">
                           {complianceResult.requiresFFL && (
                               <div className="bg-amber-500/10 border border-amber-500/50 p-3 flex gap-2 text-amber-500 text-xs items-center">
                                   <Truck size={16} />
                                   <span>ITEM WILL BE SHIPPED TO PREFERRED FFL DEALER.</span>
                               </div>
                           )}
                           <TacticalButton onClick={confirmTransaction} fullWidth size="lg" variant="amber">
                               CONFIRM PURCHASE
                           </TacticalButton>
                       </div>
                   )}

                   {purchaseStage === 'SUCCESS' && (
                       <div className="bg-green-500/10 border border-green-500/50 p-4 text-center">
                           <div className="inline-flex p-2 bg-green-500 rounded-full text-black mb-2"><Check /></div>
                           <h4 className="font-bold text-green-500">TRANSACTION COMPLETE</h4>
                           <p className="text-xs text-slate-400">Receipt generated. Inventory updated.</p>
                       </div>
                   )}
               </div>
            </div>
        </GlassPanel>
    </div>
  );
};

export const Marketplace: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<MarketItem | null>(null);

  const handleItemClick = (item: MarketItem) => {
      setSelectedItem(item);
      playSound('click');
  };

  return (
    <div className="p-6 h-full overflow-y-auto animate-in fade-in duration-500 relative">
       {selectedItem && <ProductDetailOverlay item={selectedItem} onClose={() => setSelectedItem(null)} />}

       <div className="flex justify-between items-end mb-6">
         <SectionHeader title="Black Market" subtitle="Verified Vendor Network" />
         <div className="flex items-center gap-2 text-amber-500 font-mono-tech text-xl bg-amber-500/10 px-4 py-2 border border-amber-500/30">
           <span className="font-bold">CR:</span> 45,200
         </div>
       </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {MARKET_ITEMS.map((item) => {
             const rarityColor = {
                COMMON: 'bg-slate-500',
                RARE: 'bg-cyan-500',
                EPIC: 'bg-purple-500',
                LEGENDARY: 'bg-amber-500'
             }[item.rarity];

             return (
               <GlassPanel 
                key={item.id} 
                className="group hover:border-cyan-400 transition-colors duration-300 cursor-pointer"
                >
                  <div 
                    onClick={() => handleItemClick(item)}
                    className="aspect-square w-full relative overflow-hidden bg-slate-800/50"
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-all duration-500" />
                    <div className="absolute top-2 left-2">
                      <Badge text={item.rarity} color={rarityColor} />
                    </div>
                    {item.compliance.requiresFFL && (
                        <div className="absolute top-2 right-2 bg-black/80 p-1 rounded border border-amber-500 text-amber-500" title="FFL Required">
                            <Scale size={14} />
                        </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                       <h3 className="font-bold text-lg leading-tight truncate">{item.name}</h3>
                    </div>
                    <p className="text-xs text-slate-500 font-mono-tech mb-4">{item.category} MODIFICATION</p>
                    
                    <div className="flex items-center justify-between mt-auto">
                       <span className="text-xl font-mono-tech text-white">{item.price} CR</span>
                       <button 
                         onClick={() => handleItemClick(item)}
                         className="p-2 bg-cyan-600 hover:bg-cyan-500 text-black transition-colors clip-path-polygon"
                       >
                          <ShoppingCart size={18} />
                       </button>
                    </div>
                  </div>
               </GlassPanel>
             )
          })}
       </div>
    </div>
  );
};