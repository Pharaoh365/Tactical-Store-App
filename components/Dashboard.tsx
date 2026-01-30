import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassPanel, TacticalButton, Badge } from './TacticalUI';
import { Crosshair, ShoppingBag, Radio, Cpu, Activity, Shield, Map, Zap, Package, Wallet, User, Check, Cloud, FileText, Lock, Navigation, AlertTriangle } from 'lucide-react';
import { ExternalIntegrations, LegalComplianceService, IdentityManager, UserIdentity } from '../services/nexusCore';
import { CloudDocument, RangeLocation, LegalUpdate } from '../types';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState<CloudDocument[]>([]);
  const [ranges, setRanges] = useState<RangeLocation[]>([]);
  const [laws, setLaws] = useState<LegalUpdate[]>([]);
  const [identity, setIdentity] = useState<UserIdentity | null>(null);

  useEffect(() => {
    // Load dashboard data
    const loadData = async () => {
        const docs = await ExternalIntegrations.getCloudDocuments();
        setDocuments(docs);
        
        const nearbyRanges = await ExternalIntegrations.getNearbyRanges(0, 0);
        setRanges(nearbyRanges);

        const activeLaws = LegalComplianceService.getActiveLaws('CA');
        setLaws(activeLaws);

        const id = await IdentityManager.getInstance().authenticate();
        setIdentity(id);
    };
    loadData();
  }, []);

  return (
    <div className="p-6 h-full overflow-y-auto animate-in fade-in duration-500">
      <div className="mb-8 flex items-end justify-between">
        <div>
            <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white">
            Command Center
            </h1>
            <p className="text-cyan-500 font-mono-tech tracking-widest uppercase text-sm mt-2">
            // OPERATOR: {identity?.callsign || 'LOADING...'} // STATUS: ACTIVE
            </p>
        </div>
        <div className="hidden md:flex gap-4">
            <div className="text-right">
                <div className="text-xs text-slate-500 font-mono-tech">LOCAL TIME</div>
                <div className="text-xl font-bold text-slate-200">14:00 Zulu</div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN: IDENTITY & ACTIONS (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
              {/* Profile Card */}
              <GlassPanel className="p-6 bg-gradient-to-br from-slate-900 to-slate-950">
                  <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-amber-500 text-black flex items-center justify-center font-black text-2xl clip-corner-tl">
                          {identity?.callsign.substring(0,2) || 'K1'}
                      </div>
                      <div>
                          <h2 className="text-xl font-bold text-white uppercase">{identity?.callsign || '...'}</h2>
                          <div className="flex items-center gap-2 text-xs font-mono-tech text-slate-400">
                              <Shield size={12} className="text-cyan-500" /> 
                              LVL {identity?.level || 1} VANGUARD
                          </div>
                      </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-slate-800/50 p-3 border border-white/5">
                          <div className="text-[10px] text-slate-500 uppercase">Wallet Balance</div>
                          <div className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                              {identity?.credits.toLocaleString() || 0} CR
                          </div>
                      </div>
                      <div className="bg-slate-800/50 p-3 border border-white/5">
                          <div className="text-[10px] text-slate-500 uppercase">Reputation</div>
                          <div className="text-lg font-bold text-amber-500">EXALTED</div>
                      </div>
                  </div>

                  <div className="space-y-2">
                      <TacticalButton fullWidth onClick={() => navigate('/armory')}><Crosshair size={16} /> CONFIG LOADOUT</TacticalButton>
                      <TacticalButton fullWidth variant="ghost" onClick={() => navigate('/market')}><ShoppingBag size={16} /> MARKET ACCESS</TacticalButton>
                  </div>
              </GlassPanel>

              {/* Secure Cloud Vault */}
              <GlassPanel className="p-4">
                  <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                          <Lock size={14} /> Secure Vault
                      </h3>
                      <div className="flex gap-1">
                          <Cloud size={14} className={identity?.connectedAccounts.google ? "text-green-500" : "text-slate-700"} />
                          <Cloud size={14} className={identity?.connectedAccounts.dropbox ? "text-blue-500" : "text-slate-700"} />
                      </div>
                  </div>
                  <div className="space-y-2">
                      {documents.map(doc => (
                          <div key={doc.id} className="flex items-center gap-3 p-2 bg-black/20 hover:bg-white/5 border border-transparent hover:border-slate-600 transition-colors cursor-pointer group">
                              <FileText size={16} className="text-cyan-500" />
                              <div className="flex-1 min-w-0">
                                  <div className="text-xs font-bold text-slate-300 truncate group-hover:text-white">{doc.name}</div>
                                  <div className="text-[8px] text-slate-500 uppercase">{doc.provider} • {doc.dateAdded}</div>
                              </div>
                              {doc.secure && <Lock size={10} className="text-amber-500" />}
                          </div>
                      ))}
                      <div className="text-[10px] text-center text-slate-500 mt-2 cursor-pointer hover:text-cyan-400">
                          + LINK EXTERNAL DRIVE
                      </div>
                  </div>
              </GlassPanel>
          </div>

          {/* RIGHT COLUMN: CONTENT & INTEL (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
              
              {/* Range Locator & Legal Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Range Locator */}
                  <GlassPanel className="p-0 overflow-hidden relative">
                      <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-118.2437,34.0522,12,0/600x400?access_token=mock')] bg-cover opacity-50"></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                      <div className="relative z-10 p-4 h-full flex flex-col">
                          <h3 className="text-xs font-bold text-slate-300 uppercase mb-4 flex items-center gap-2">
                              <Navigation size={14} className="text-amber-500" /> Range Locator
                          </h3>
                          <div className="space-y-2 mt-auto">
                              {ranges.map(range => (
                                  <div key={range.id} className="bg-black/60 backdrop-blur p-2 flex justify-between items-center border-l-2 border-cyan-500">
                                      <div>
                                          <div className="text-xs font-bold text-white">{range.name}</div>
                                          <div className="text-[9px] text-slate-400">{range.type} • {range.distance}</div>
                                      </div>
                                      <div className="text-xs font-mono-tech text-amber-500">{range.rating}★</div>
                                  </div>
                              ))}
                          </div>
                      </div>
                  </GlassPanel>

                  {/* Legal Brief */}
                  <GlassPanel className="p-4">
                       <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                          <Activity size={14} /> Legal Brief
                      </h3>
                      <div className="space-y-3">
                          {laws.map(law => (
                              <div key={law.id} className="flex gap-3 items-start border-b border-white/5 pb-2">
                                  <div className={`mt-1 w-1.5 h-1.5 rounded-full ${law.severity === 'CRITICAL' ? 'bg-red-500 animate-pulse' : (law.severity === 'WARNING' ? 'bg-amber-500' : 'bg-cyan-500')}`}></div>
                                  <div>
                                      <div className="text-xs font-bold text-slate-200 leading-tight">{law.title}</div>
                                      <div className="text-[9px] text-slate-500 mt-0.5">{law.jurisdiction} • {law.date}</div>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </GlassPanel>
              </div>

              {/* Quick Nav Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div onClick={() => navigate('/social')} className="bg-slate-900/50 border border-slate-700 hover:border-cyan-500 p-4 h-32 flex flex-col justify-between cursor-pointer group transition-all">
                      <Radio className="text-slate-500 group-hover:text-cyan-500" />
                      <div>
                          <div className="text-lg font-bold text-white">Comms</div>
                          <div className="text-[10px] text-slate-500">3 New Alerts</div>
                      </div>
                  </div>
                  <div onClick={() => navigate('/market')} className="bg-slate-900/50 border border-slate-700 hover:border-amber-500 p-4 h-32 flex flex-col justify-between cursor-pointer group transition-all">
                      <ShoppingBag className="text-slate-500 group-hover:text-amber-500" />
                      <div>
                          <div className="text-lg font-bold text-white">Market</div>
                          <div className="text-[10px] text-slate-500">Restock Live</div>
                      </div>
                  </div>
                  <div onClick={() => navigate('/ai')} className="bg-slate-900/50 border border-slate-700 hover:border-red-500 p-4 h-32 flex flex-col justify-between cursor-pointer group transition-all">
                      <Activity className="text-slate-500 group-hover:text-red-500" />
                      <div>
                          <div className="text-lg font-bold text-white">Range Data</div>
                          <div className="text-[10px] text-slate-500">Syncing...</div>
                      </div>
                  </div>
              </div>

              {/* System Diagnostics */}
              <GlassPanel className="p-4 flex items-center justify-between gap-6">
                 <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-slate-800 flex items-center justify-center text-green-500">
                         <Zap size={20} />
                     </div>
                     <div>
                         <div className="text-xs text-slate-500 uppercase">System Status</div>
                         <div className="font-bold text-white">OPTIMAL</div>
                     </div>
                 </div>
                 <div className="h-8 w-px bg-white/10"></div>
                 <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-slate-800 flex items-center justify-center text-amber-500">
                         <Shield size={20} />
                     </div>
                     <div>
                         <div className="text-xs text-slate-500 uppercase">Compliance</div>
                         <div className="font-bold text-white">VERIFIED ({identity?.jurisdiction || 'UNK'})</div>
                     </div>
                 </div>
                 <div className="h-8 w-px bg-white/10"></div>
                 <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-slate-800 flex items-center justify-center text-cyan-500">
                         <Map size={20} />
                     </div>
                     <div>
                         <div className="text-xs text-slate-500 uppercase">Location</div>
                         <div className="font-bold text-white">SECURE</div>
                     </div>
                 </div>
              </GlassPanel>
          </div>
      </div>
    </div>
  );
};