import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Crosshair, ShoppingBag, Radio, Cpu, Menu, Settings, Grid, Bell, CreditCard, ChevronRight, AlertTriangle, X } from 'lucide-react';
import { playSound, triggerHaptic } from '../services/feedbackService';
import { IdentityManager, UserIdentity, LegalComplianceService, NexusEvent } from '../services/nexusCore';

interface ShellProps {
  children: React.ReactNode;
}

const SystemAlert: React.FC<{ event: NexusEvent | null; onClose: () => void }> = ({ event, onClose }) => {
  if (!event || event.type !== 'LEGAL_ALERT') return null;

  const isCritical = event.payload.level === 'CRITICAL';
  const color = isCritical ? 'red' : 'amber';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className={`
        w-full max-w-md bg-slate-900 border-2 border-${color}-500 relative clip-angled
        shadow-[0_0_50px_rgba(239,68,68,0.2)]
      `}>
         {/* Header */}
         <div className={`bg-${color}-500 text-black font-black p-3 flex justify-between items-center`}>
            <div className="flex items-center gap-2">
                <AlertTriangle size={24} className={isCritical ? 'animate-pulse' : ''} />
                <span className="uppercase tracking-tighter text-lg">{event.payload.level} ALERT</span>
            </div>
            <button onClick={onClose}><X size={24} /></button>
         </div>

         {/* Content */}
         <div className="p-6">
            <div className={`text-${color}-500 font-mono-tech text-xs uppercase mb-2`}>
                // NEXUS CORE COMPLIANCE ENGINE //
            </div>
            <h3 className="text-white text-xl font-bold mb-4 uppercase leading-tight">
                {event.payload.message}
            </h3>
            <div className="bg-black/40 p-3 border border-white/10 font-mono-tech text-xs text-slate-400">
                REF_CODE: {event.payload.code} <br/>
                TS: {event.timestamp}
            </div>
            
            <button 
                onClick={onClose}
                className={`mt-6 w-full py-3 bg-${color}-500/10 border border-${color}-500 text-${color}-500 font-bold uppercase hover:bg-${color}-500 hover:text-black transition-colors`}
            >
                ACKNOWLEDGE
            </button>
         </div>
      </div>
    </div>
  );
};

export const SuperAppShell: React.FC<ShellProps> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [identity, setIdentity] = useState<UserIdentity | null>(null);
  const [activeAlert, setActiveAlert] = useState<NexusEvent | null>(null);
  const location = useLocation();

  useEffect(() => {
    // 1. Authenticate via the Shared Core Nexus Library on mount
    const initNexus = async () => {
      try {
        const mgr = IdentityManager.getInstance();
        const user = await mgr.authenticate();
        setIdentity(user);

        // 2. Subscribe to Nexus Core Events
        const unsubscribe = mgr.getEventBus().subscribe((event) => {
            if (event.type === 'LEGAL_ALERT') {
                playSound('error');
                triggerHaptic('heavy');
                setActiveAlert(event);
            } else if (event.type === 'WALLET_UPDATE') {
                // Optimistic update of local state from core event
                setIdentity(prev => prev ? ({ ...prev, credits: event.payload.newBalance }) : null);
                playSound('success');
            }
        });

        // 3. Trigger a simulation of the background compliance service
        setTimeout(() => {
            LegalComplianceService.runDailyComplianceCheck();
        }, 3000);

        return () => unsubscribe();
      } catch (e) {
        console.error("Nexus Core Authentication Failed", e);
      }
    };
    initNexus();
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    playSound('click');
    triggerHaptic('light');
  };

  const NavItem = ({ to, icon: Icon, label, activeColor = 'cyan' }: { to: string, icon: any, label: string, activeColor?: string }) => (
    <NavLink 
      to={to} 
      onClick={handleNavClick}
      onMouseEnter={() => playSound('hover')}
      className={({ isActive }) => `
        relative flex items-center gap-3 p-4 transition-all duration-200 group overflow-hidden
        ${isActive 
          ? `text-${activeColor}-400 bg-white/5` 
          : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'}
      `}
    >
      {({ isActive }) => (
        <>
          {isActive && <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${activeColor}-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]`}></div>}
          <Icon size={20} className={isActive ? `text-${activeColor}-500` : ''} />
          <span className="font-mono-tech uppercase tracking-wider text-sm font-bold">{label}</span>
          {isActive && <ChevronRight size={16} className="ml-auto opacity-50" />}
        </>
      )}
    </NavLink>
  );

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 overflow-hidden relative selection:bg-cyan-500/30">
      <SystemAlert event={activeAlert} onClose={() => setActiveAlert(null)} />
      
      {/* Sidebar Navigation (Shell) */}
      <aside className={`
        absolute md:relative z-50 h-full w-72 bg-slate-900/95 backdrop-blur-xl border-r border-white/5 flex flex-col
        transition-transform duration-300 shadow-2xl
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div className="p-6 border-b border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-20">
             <Grid size={48} />
          </div>
          <h1 className="text-3xl font-black italic tracking-tighter text-white relative z-10">
            VANGUARD
            <span className="text-cyan-500 text-4xl leading-3">.</span>
          </h1>
          <p className="text-[10px] text-cyan-500 font-mono-tech mt-1 tracking-[0.3em] uppercase relative z-10">
             Tactical OS v3.0
          </p>
        </div>

        {/* Identity Card (Nexus Core) */}
        <div className="p-4">
           <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-4 border border-slate-700 relative group overflow-hidden clip-angled">
              {/* Holographic sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none transform translate-x-full group-hover:translate-x-[-100%] transition-transform"></div>
              
              <div className="flex items-center gap-3 mb-3">
                 <div className="w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-black text-xl clip-corner-tl">
                   {identity ? identity.callsign.substring(0,2) : '..'}
                 </div>
                 <div>
                    <div className="text-xs text-slate-400 font-mono-tech">OPERATOR ID</div>
                    <div className="text-lg font-bold text-white uppercase tracking-tight">
                        {identity ? identity.callsign : 'AUTHENTICATING...'}
                    </div>
                 </div>
              </div>
              
              <div className="flex items-center justify-between text-xs font-mono-tech border-t border-white/10 pt-2">
                 <div className="flex items-center gap-1 text-cyan-400">
                    <span className={`w-2 h-2 rounded-full ${identity ? 'bg-cyan-500' : 'bg-slate-500'} animate-pulse`}></span>
                    {identity ? 'NEXUS LINKED' : 'OFFLINE'}
                 </div>
                 <div className="text-amber-500 font-bold">LVL {identity ? identity.level : '--'}</div>
              </div>
              
              {identity && (
                 <div className="mt-2 text-[8px] text-slate-600 font-mono-tech truncate">
                    DID: {identity.did}
                 </div>
              )}
           </div>
        </div>

        {/* Wallet Display */}
        <div className="px-4 pb-4">
           <div className="flex items-center justify-between bg-black/40 p-3 border border-white/5 rounded-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <CreditCard size={14} />
                <span className="text-xs font-mono-tech">CREDITS</span>
              </div>
              <span className="font-mono-tech text-cyan-400 font-bold tracking-widest">
                  {identity ? identity.credits.toLocaleString() : '---'} CR
              </span>
           </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-2 flex flex-col gap-1 overflow-y-auto no-scrollbar">
          <div className="px-4 py-2 text-xs font-mono-tech text-slate-600 uppercase tracking-widest">Modules</div>
          <NavItem to="/" icon={Grid} label="Dashboard" />
          <NavItem to="/armory" icon={Crosshair} label="Armory" />
          <NavItem to="/market" icon={ShoppingBag} label="Market" activeColor="amber" />
          <NavItem to="/social" icon={Radio} label="Comms" />
          <NavItem to="/ai" icon={Cpu} label="Tactical AI" activeColor="red" />
        </nav>

        {/* Footer Settings */}
        <div className="p-4 border-t border-white/10 bg-black/20">
           <button className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors w-full">
              <Settings size={18} />
              <span className="text-xs font-mono-tech uppercase">System Config</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-slate-950">
        {/* Top Bar (HUD) */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur z-40">
           <div className="flex items-center gap-4">
             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-cyan-500">
               <Menu />
             </button>
             {/* Breadcrumbs simulation */}
             <div className="hidden md:flex items-center gap-2 text-xs font-mono-tech text-slate-500 uppercase">
                <span>SYS</span>
                <span>/</span>
                <span className="text-cyan-500">{location.pathname === '/' ? 'DASHBOARD' : location.pathname.substring(1)}</span>
             </div>
           </div>

           <div className="flex items-center gap-4">
              <div className="hidden md:block text-xs font-mono-tech text-slate-500">
                LAT: 34.0522 N / LON: 118.2437 W
              </div>
              <button className="relative p-2 text-slate-400 hover:text-cyan-400 transition-colors">
                 <Bell size={18} />
                 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>
           </div>
        </header>

        {/* Content Viewport */}
        <div className="flex-1 overflow-hidden relative perspective-1000">
           {/* Background Grid Decoration */}
           <div className="absolute inset-0 bg-hex-pattern opacity-50 pointer-events-none"></div>
           <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-cyan-500/5 blur-[100px] pointer-events-none"></div>
           
           {children}
        </div>
      </main>
    </div>
  );
};