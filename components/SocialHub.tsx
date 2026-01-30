import React, { useState } from 'react';
import { SOCIAL_POSTS, MARKET_ITEMS } from '../constants';
import { GlassPanel, SectionHeader, TacticalButton, Badge } from './TacticalUI';
import { MessageSquare, Heart, Share2, ShieldCheck, ShoppingBag, ArrowUpRight, Link, RefreshCw } from 'lucide-react';
import { playSound } from '../services/feedbackService';
import { useNavigate } from 'react-router-dom';

export const SocialHub: React.FC = () => {
  const navigate = useNavigate();
  const [activeShopPost, setActiveShopPost] = useState<string | null>(null);

  const toggleShop = (postId: string) => {
      if (activeShopPost === postId) setActiveShopPost(null);
      else {
          setActiveShopPost(postId);
          playSound('click');
      }
  };

  const handleBuyNow = () => {
      navigate('/market'); // In a real app, this would open specific product overlay
  };

  return (
    <div className="p-6 h-full flex flex-col animate-in fade-in duration-500">
      <SectionHeader title="Comms Channel" subtitle="Global Operator Network" />
      
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        {/* Main Feed */}
        <div className="lg:col-span-2 overflow-y-auto no-scrollbar pr-2 space-y-4">
           {SOCIAL_POSTS.map(post => {
             const linkedItems = post.linkedProductIds 
                ? MARKET_ITEMS.filter(item => post.linkedProductIds?.includes(item.id)) 
                : [];
             
             return (
                <GlassPanel key={post.id} className="p-0 border-slate-700 hover:border-slate-600 overflow-hidden">
                    <div className="p-4 pb-0">
                        <div className="flex items-center gap-3 mb-4">
                        <img src={post.avatar} className="w-10 h-10 rounded bg-slate-800 object-cover border border-slate-600" />
                        <div>
                            <div className="flex items-center gap-1">
                            <h4 className="font-bold text-slate-200">{post.user}</h4>
                            {post.verified && <ShieldCheck size={14} className="text-cyan-500" />}
                            </div>
                            <p className="text-xs text-slate-500 font-mono-tech">{post.timestamp}</p>
                        </div>
                        </div>
                        
                        <p className="text-slate-300 mb-4">{post.content}</p>
                    </div>
                    
                    {post.image && (
                    <div className="relative">
                        <img src={post.image} className="w-full h-64 object-cover" />
                        
                        {/* Interactive Tag overlay */}
                        {linkedItems.length > 0 && (
                            <button 
                                onClick={() => toggleShop(post.id)}
                                className="absolute bottom-4 right-4 bg-black/80 backdrop-blur text-white px-3 py-1 text-xs font-mono-tech flex items-center gap-2 border border-white/20 hover:bg-cyan-900/80 hover:border-cyan-500 transition-colors"
                            >
                                <ShoppingBag size={12} /> SHOP LOADOUT ({linkedItems.length})
                            </button>
                        )}
                    </div>
                    )}

                    {/* Shop Overlay (Expanded) */}
                    {activeShopPost === post.id && linkedItems.length > 0 && (
                        <div className="bg-slate-900/90 border-y border-cyan-500/30 p-4 animate-in slide-in-from-top-4 duration-200">
                            <div className="text-xs text-cyan-500 font-bold uppercase mb-3 flex items-center gap-2">
                                <ArrowUpRight size={14} /> Available in Marketplace
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {linkedItems.map(item => (
                                    <div key={item.id} className="bg-black/40 border border-white/5 p-2 flex gap-3 items-center group cursor-pointer hover:border-cyan-500/50" onClick={handleBuyNow}>
                                        <img src={item.image} className="w-12 h-12 object-cover bg-slate-800" />
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-bold truncate text-white group-hover:text-cyan-400">{item.name}</div>
                                            <div className="text-xs text-slate-500">{item.price} CR</div>
                                        </div>
                                        <div className="text-cyan-500 opacity-0 group-hover:opacity-100"><ShoppingBag size={16} /></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <div className="flex items-center gap-6 text-sm text-slate-500 font-mono-tech p-4 bg-black/20">
                    <button className="flex items-center gap-2 hover:text-cyan-400 transition-colors"><Heart size={16} /> {post.likes}</button>
                    <button className="flex items-center gap-2 hover:text-cyan-400 transition-colors"><MessageSquare size={16} /> {post.comments}</button>
                    <button className="flex items-center gap-2 hover:text-cyan-400 transition-colors ml-auto"><Share2 size={16} /> SHARE</button>
                    </div>
                </GlassPanel>
             );
           })}
        </div>

        {/* Sidebar / Trending */}
        <div className="hidden lg:flex flex-col gap-4">
           {/* SYNC CENTER */}
          <GlassPanel className="p-4 h-fit border-amber-500/30">
            <h3 className="text-lg font-bold text-amber-500 uppercase mb-4 tracking-wider flex items-center gap-2">
                <RefreshCw size={16} /> Sync Center
            </h3>
            <div className="space-y-3">
                {[
                    { name: 'Discord', status: 'LINKED', color: 'text-purple-400' },
                    { name: 'Reddit', status: 'SYNCING...', color: 'text-orange-400' },
                    { name: 'Instagram', status: 'CONNECT', color: 'text-slate-500' }
                ].map(social => (
                    <div key={social.name} className="flex justify-between items-center bg-black/30 p-2 border border-white/5">
                        <span className="text-sm font-bold text-slate-300">{social.name}</span>
                        <span className={`text-[10px] font-mono-tech ${social.color}`}>{social.status}</span>
                    </div>
                ))}
            </div>
            <div className="mt-4 text-[10px] text-slate-500 font-mono-tech leading-tight">
                PERMISSION: CONTACT_SYNC ACTIVE <br/>
                GROUPS: 4 FOUND
            </div>
          </GlassPanel>

          <GlassPanel className="p-4 h-fit">
            <h3 className="text-lg font-bold text-cyan-500 uppercase mb-4 tracking-wider">Trending Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['#Gunsmith', '#LoadoutMeta', '#TacticalGear', '#RangeDay', '#Milsim'].map(tag => (
                <span key={tag} className="text-xs bg-slate-800 px-2 py-1 border border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 cursor-pointer transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </GlassPanel>
          
          <GlassPanel className="p-4 flex-1">
             <h3 className="text-lg font-bold text-white uppercase mb-4 tracking-wider">Mission Updates</h3>
             <ul className="space-y-3 text-sm font-mono-tech">
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-300">Daily Challenge</span>
                  <span className="text-cyan-400">ACTIVE</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-300">Clan Wars</span>
                  <span className="text-slate-500">ENDS 2H</span>
                </li>
             </ul>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
};