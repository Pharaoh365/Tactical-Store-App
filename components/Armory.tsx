import React, { useState, useRef, useEffect, useMemo } from 'react';
import { WEAPONS, MARKET_ITEMS } from '../constants';
import { Weapon, MarketItem, PartSlot, WeaponClass } from '../types';
import { GlassPanel, TacticalButton, SectionHeader, Badge } from './TacticalUI';
import { 
  BarChart3, Move3d, Search, 
  RotateCw, ZoomIn, Lock, ChevronRight, Circle, CheckCircle2, DollarSign, X
} from 'lucide-react';
import { playSound, triggerHaptic } from '../services/feedbackService';
import { EquipParticles } from './Particles';
import { IdentityManager } from '../services/nexusCore';

// --- UTILITY COMPONENTS ---

const StatBar: React.FC<{ label: string; value: number; preview?: number }> = ({ label, value, preview }) => {
  const isDiff = preview !== undefined && preview !== value;
  const isBuff = preview !== undefined && preview > value;
  const diffVal = preview !== undefined ? Math.abs(preview - value) : 0;
  
  return (
    <div className="flex flex-col gap-0.5 mb-2">
      <div className="flex justify-between items-end">
        <span className="text-[10px] uppercase font-mono-tech text-slate-400 tracking-wider">{label}</span>
        <div className="flex gap-2">
            <span className="text-xs font-bold text-white font-mono-tech">{Math.round(value)}</span>
            {isDiff && (
                <span className={`text-xs font-bold font-mono-tech ${isBuff ? 'text-green-500' : 'text-red-500'}`}>
                    {isBuff ? '+' : '-'}{diffVal}
                </span>
            )}
        </div>
      </div>
      <div className="h-1.5 w-full bg-slate-800 skew-x-[-15deg] overflow-hidden flex gap-0.5 relative">
         {/* Base Value */}
         <div className="h-full bg-white transition-all duration-300" style={{ width: `${Math.min(100, value)}%` }}></div>
         {/* Preview Buff (Green) */}
         {isBuff && (
             <div className="h-full bg-green-500 opacity-80" style={{ width: `${Math.min(100, preview! - value)}%`, marginLeft: `${value}%` }}></div>
         )}
         {/* Preview Nerf (Red Overlay on base) */}
         {!isBuff && isDiff && (
             <div className="absolute top-0 h-full bg-red-500 opacity-80" style={{ left: `${preview}%`, width: `${value - preview!}%` }}></div>
         )}
      </div>
    </div>
  );
};

// --- 3D VIEWER COMPONENT ---

const InteractiveViewer: React.FC<{ 
  weapon: Weapon; 
  loadout: Partial<Record<PartSlot, MarketItem | null>>;
  onPartClick: (slot: PartSlot) => void;
  highlightSlot: string | null;
}> = ({ weapon, loadout, onPartClick, highlightSlot }) => {
  const [rotation, setRotation] = useState({ x: -5, y: 15 });
  const [zoom, setZoom] = useState(1.1);
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - lastMouse.current.x;
    const deltaY = e.clientY - lastMouse.current.y;
    setRotation(prev => ({
      x: Math.max(-20, Math.min(20, prev.x - deltaY * 0.3)), 
      y: prev.y + deltaX * 0.3
    }));
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => { isDragging.current = false; };
  const handleWheel = (e: React.WheelEvent) => {
    setZoom(prev => Math.max(0.8, Math.min(2.0, prev - e.deltaY * 0.001)));
  };

  useEffect(() => { setRotation({ x: -5, y: 15 }); setZoom(1.1); }, [weapon.id]);

  const hitboxes: { slot: PartSlot, x: number, y: number, w: number, h: number }[] = [
    { slot: 'MUZZLE', x: -140, y: -20, w: 40, h: 40 },
    { slot: 'BARREL', x: -80, y: -20, w: 80, h: 30 },
    { slot: 'OPTIC', x: 20, y: -50, w: 60, h: 40 },
    { slot: 'STOCK', x: 130, y: 0, w: 70, h: 60 },
    { slot: 'MAGAZINE', x: 50, y: 50, w: 40, h: 80 },
    { slot: 'GRIP', x: -10, y: 50, w: 30, h: 50 },
  ];

  return (
    <div 
      className="relative w-full h-full overflow-hidden bg-[radial-gradient(circle_at_center,_#1e293b_0%,_#020617_100%)] cursor-move select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
       <div className="absolute inset-0 pointer-events-none opacity-20 bg-grid-pattern transform scale-[2] origin-center"></div>

       <div className="w-full h-full flex items-center justify-center perspective-1000" style={{ perspective: '1200px' }}>
          <div 
            className="relative transition-transform duration-75 ease-out transform-style-3d"
            style={{ transform: `scale(${zoom}) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
          >
             {/* THE WEAPON "MODEL" */}
             <div className="relative group w-96 h-32 bg-slate-800/80 border border-slate-600 backdrop-blur-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <img 
                    src={weapon.image} 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] max-w-none mix-blend-overlay opacity-60 pointer-events-none" 
                    draggable={false}
                />
                
                {/* Dynamic Shapes for Parts based on Loadout */}
                {loadout['BARREL'] && <div className="absolute -left-36 top-10 w-36 h-8 bg-slate-700 border-y border-slate-600 origin-right transition-all animate-in slide-in-from-right-4"></div>}
                {loadout['STOCK'] && <div className="absolute -right-28 top-0 w-28 h-32 bg-slate-800 border border-slate-600 clip-path-polygon origin-left animate-in slide-in-from-left-4"></div>}
                {loadout['MAGAZINE'] && <div className="absolute left-24 top-32 w-16 h-28 bg-slate-900 border border-slate-700 -skew-x-6 origin-top animate-in slide-in-from-top-4"></div>}
                {loadout['OPTIC'] && <div className="absolute left-10 -top-12 w-20 h-12 bg-slate-900 border border-slate-600 rounded animate-in fade-in zoom-in"></div>}

                {/* HITBOXES */}
                {hitboxes.map(hb => {
                    const part = loadout[hb.slot];
                    const isHovered = highlightSlot === hb.slot;
                    return (
                        <div
                            key={hb.slot}
                            onClick={(e) => { e.stopPropagation(); onPartClick(hb.slot); }}
                            className={`
                                absolute border-2 transition-all duration-200 cursor-pointer z-50 flex items-center justify-center
                                ${isHovered ? 'bg-amber-500/20 border-amber-400' : 'bg-transparent border-transparent hover:border-white/30'}
                            `}
                            style={{ 
                                left: '50%', top: '50%', 
                                marginLeft: hb.x, marginTop: hb.y, 
                                width: hb.w, height: hb.h,
                                transform: 'translate(-50%, -50%)'
                            }}
                        >
                            {part && !isHovered && (
                                <div className="absolute -top-2 -right-2 w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_10px_cyan]"></div>
                            )}
                            <div className={`
                                absolute -top-8 bg-black/80 text-[10px] font-bold text-white px-2 py-1 border border-white/20 whitespace-nowrap pointer-events-none transition-opacity
                                ${isHovered ? 'opacity-100' : 'opacity-0'}
                            `}>
                                {hb.slot}: {part ? part.name : 'FACTORY'}
                            </div>
                        </div>
                    );
                })}
             </div>
          </div>
       </div>

       <div className="absolute bottom-6 right-6 flex flex-col gap-2">
           <div className="bg-black/60 p-2 rounded text-slate-400 border border-white/10"><RotateCw size={20} /></div>
           <div className="bg-black/60 p-2 rounded text-slate-400 border border-white/10"><ZoomIn size={20} /></div>
       </div>
    </div>
  );
};

// --- PARTS BROWSER MODAL ---

const PartsBrowser: React.FC<{ 
    slot: PartSlot; 
    weapon: Weapon; 
    currentPart: MarketItem | null;
    currentStats: Weapon['stats'];
    onEquip: (item: MarketItem | null) => void;
    onClose: () => void;
}> = ({ slot, weapon, currentPart, currentStats, onEquip, onClose }) => {
    const [selectedItem, setSelectedItem] = useState<MarketItem | null>(currentPart);
    
    const compatibleItems = useMemo(() => {
        return MARKET_ITEMS.filter(item => item.category === slot);
    }, [slot]);

    const handleEquip = () => {
        onEquip(selectedItem);
        playSound('equip');
        triggerHaptic('heavy');
        onClose();
    };

    // Strict Calculation for Preview
    const previewStats = useMemo(() => {
        const stats = { ...currentStats };
        
        // Helper to safely add/subtract
        const applyMod = (mod: NonNullable<MarketItem['statModifier']>, factor: 1 | -1) => {
            if (mod.damage) stats.damage += mod.damage * factor;
            if (mod.accuracy) stats.accuracy += mod.accuracy * factor;
            if (mod.range) stats.range += mod.range * factor;
            if (mod.mobility) stats.mobility += mod.mobility * factor;
            if (mod.handling) stats.handling += mod.handling * factor;
            if (mod.fireRate) stats.fireRate += mod.fireRate * factor;
        };

        // Remove current part effect from "currentStats" to get base, then add new part
        // Actually, currentStats already includes currentPart. 
        // So we subtract currentPart (if any) and add selectedItem (if any).
        
        if (currentPart && currentPart.statModifier) {
            applyMod(currentPart.statModifier, -1);
        }
        if (selectedItem && selectedItem.statModifier) {
            applyMod(selectedItem.statModifier, 1);
        }
        
        // Clamp
        Object.keys(stats).forEach(k => {
            const key = k as keyof typeof stats;
            stats[key] = Math.max(0, Math.min(100, stats[key]));
        });

        return stats;
    }, [currentStats, currentPart, selectedItem]);

    return (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-in slide-in-from-right duration-300">
            <div className="w-full max-w-md bg-slate-900 h-full border-l border-white/10 flex flex-col shadow-2xl">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-950">
                    <div>
                        <div className="text-[10px] text-amber-500 font-mono-tech uppercase">GUNSMITH // {weapon.name}</div>
                        <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Select {slot}</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X /></button>
                </div>

                {/* Preview Stats */}
                <div className="p-4 bg-black/20 border-b border-white/5 space-y-2">
                     <div className="text-[10px] text-slate-500 uppercase font-mono-tech mb-2">Projected Impact</div>
                     <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                        <StatBar label="ACC" value={currentStats.accuracy} preview={previewStats.accuracy} />
                        <StatBar label="RNG" value={currentStats.range} preview={previewStats.range} />
                        <StatBar label="HND" value={currentStats.handling} preview={previewStats.handling} />
                        <StatBar label="MOB" value={currentStats.mobility} preview={previewStats.mobility} />
                     </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    <div 
                        onClick={() => setSelectedItem(null)}
                        className={`p-3 border flex items-center gap-4 cursor-pointer transition-all ${selectedItem === null ? 'bg-amber-500/10 border-amber-500' : 'bg-slate-800 border-slate-700 hover:border-slate-500'}`}
                    >
                        <div className="w-16 h-16 bg-slate-900 flex items-center justify-center text-slate-500"><Circle size={24} /></div>
                        <div className="flex-1">
                            <div className="font-bold text-white">FACTORY STANDARD</div>
                            <div className="text-xs text-slate-500">Default Configuration</div>
                        </div>
                        {selectedItem === null && <CheckCircle2 className="text-amber-500" />}
                    </div>

                    {compatibleItems.map(item => (
                        <div 
                            key={item.id}
                            onClick={() => setSelectedItem(item)}
                            className={`p-3 border flex items-center gap-4 cursor-pointer transition-all ${selectedItem?.id === item.id ? 'bg-amber-500/10 border-amber-500' : 'bg-slate-800 border-slate-700 hover:border-slate-500'}`}
                        >
                            <div className="w-16 h-16 bg-slate-900 p-1">
                                <img src={item.image} className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-1">
                                <div className="font-bold text-white">{item.name}</div>
                                <div className="flex items-center gap-2 mt-1">
                                    <Badge text={item.rarity} color={item.rarity === 'LEGENDARY' ? 'bg-amber-500' : 'bg-slate-600'} />
                                    <span className="text-xs font-mono-tech text-cyan-400">{item.price} CR</span>
                                </div>
                            </div>
                            {selectedItem?.id === item.id && <CheckCircle2 className="text-amber-500" />}
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-white/10 bg-slate-950">
                    <div className="flex justify-between items-end mb-4 text-sm font-mono-tech">
                        <span className="text-slate-500">WALLET BALANCE</span>
                        <span className="text-cyan-500 font-bold">45,200 CR</span>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <div className="text-xs text-slate-500 uppercase">Cost</div>
                            <div className="text-2xl font-bold text-white flex items-center">
                                {selectedItem ? selectedItem.price : 0} <span className="text-xs ml-1 font-normal text-slate-400">CR</span>
                            </div>
                        </div>
                        <TacticalButton 
                            onClick={handleEquip} 
                            variant="amber" 
                            className="flex-1"
                            disabled={selectedItem?.id === currentPart?.id}
                        >
                            {selectedItem?.id === currentPart?.id ? 'EQUIPPED' : (selectedItem ? 'PURCHASE & EQUIP' : 'EQUIP FACTORY')}
                        </TacticalButton>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- MAIN ARMORY COMPONENT ---

export const Armory: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<WeaponClass>('ASSAULT');
  const [selectedWeapon, setSelectedWeapon] = useState<Weapon>(WEAPONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Use a map to store loadouts per weapon ID
  const [globalLoadouts, setGlobalLoadouts] = useState<Record<string, Partial<Record<PartSlot, MarketItem | null>>>>({});
  
  const [moddingSlot, setModdingSlot] = useState<PartSlot | null>(null);
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null);
  const [particleTrigger, setParticleTrigger] = useState(0);

  const currentLoadout = useMemo(() => {
      return globalLoadouts[selectedWeapon.id] || {};
  }, [globalLoadouts, selectedWeapon.id]);
  
  const filteredWeapons = useMemo(() => {
    return WEAPONS.filter(w => 
        w.type === selectedClass && 
        w.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [selectedClass, searchQuery]);

  const calculatedStats = useMemo(() => {
    const base = { ...selectedWeapon.stats };
    // Safely iterate over values of currentLoadout
    (Object.values(currentLoadout) as (MarketItem | null)[]).forEach((part) => {
        if (part && part.statModifier) {
             const mod = part.statModifier;
             if (mod.damage) base.damage += mod.damage;
             if (mod.accuracy) base.accuracy += mod.accuracy;
             if (mod.range) base.range += mod.range;
             if (mod.mobility) base.mobility += mod.mobility;
             if (mod.handling) base.handling += mod.handling;
             if (mod.fireRate) base.fireRate += mod.fireRate;
        }
    });
    // Clamp
    Object.keys(base).forEach(k => {
        const key = k as keyof typeof base;
        base[key] = Math.max(0, Math.min(100, base[key]));
    });
    return base;
  }, [selectedWeapon, currentLoadout]);

  const handleClassChange = (cls: WeaponClass) => {
    setSelectedClass(cls);
    const first = WEAPONS.find(w => w.type === cls);
    if (first) setSelectedWeapon(first);
    playSound('hover');
  };

  const handleEquipPart = (item: MarketItem | null) => {
    if (moddingSlot) {
        setGlobalLoadouts(prev => ({
            ...prev,
            [selectedWeapon.id]: {
                ...(prev[selectedWeapon.id] || {}),
                [moddingSlot]: item
            }
        }));
        setParticleTrigger(Date.now());
        IdentityManager.getInstance().updateCredits(item ? -item.price : 0);
    }
  };

  const weaponClasses: WeaponClass[] = [
    'ASSAULT', 'SMG', 'SHOTGUN', 'LMG', 'MARKSMAN', 'SNIPER', 'HANDGUN', 'MELEE'
  ];

  const slots: PartSlot[] = ['OPTIC', 'MUZZLE', 'BARREL', 'GRIP', 'STOCK', 'MAGAZINE'];

  return (
    <div className="flex h-full bg-slate-950 overflow-hidden relative animate-in fade-in duration-500">
      <EquipParticles trigger={particleTrigger} />
      
      {moddingSlot && (
          <PartsBrowser 
            slot={moddingSlot} 
            weapon={selectedWeapon}
            currentPart={currentLoadout[moddingSlot] || null}
            currentStats={calculatedStats}
            onEquip={handleEquipPart}
            onClose={() => setModdingSlot(null)}
          />
      )}

      {/* LEFT COLUMN: CONTROL & LIST */}
      <div className="w-[35%] min-w-[360px] flex flex-col border-r border-white/5 bg-slate-900/90 backdrop-blur z-20 shadow-2xl">
         
         <div className="p-4 border-b border-white/5 bg-slate-950">
            <SectionHeader title="Armory" subtitle="Weapon Selection" />
            <div className="flex gap-1 overflow-x-auto no-scrollbar pb-2 mask-linear-fade">
                {weaponClasses.map(cls => (
                   <button
                     key={cls}
                     onClick={() => handleClassChange(cls)}
                     className={`
                        px-4 py-2 text-xs font-bold uppercase whitespace-nowrap transition-all border
                        ${selectedClass === cls 
                           ? 'bg-[var(--color-primary)] text-black border-[var(--color-primary)]' 
                           : 'bg-transparent text-slate-500 border-slate-800 hover:border-slate-600 hover:text-white'}
                     `}
                   >
                      {cls}
                   </button>
                ))}
            </div>
            <div className="relative mt-4">
                <Search className="absolute left-3 top-2.5 text-slate-500" size={14} />
                <input 
                    type="text" 
                    placeholder="SEARCH WEAPON DATABASE..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 pl-10 pr-4 py-2 text-xs font-mono-tech text-white focus:border-[var(--color-primary)] focus:outline-none"
                />
            </div>
         </div>

         <div className="flex-1 overflow-y-auto p-4 space-y-2 no-scrollbar bg-black/20">
             {filteredWeapons.map(w => (
                 <div 
                    key={w.id}
                    onClick={() => { setSelectedWeapon(w); playSound('click'); }}
                    className={`
                       flex items-center gap-4 p-2 border cursor-pointer transition-all group relative overflow-hidden
                       ${selectedWeapon.id === w.id 
                         ? 'bg-gradient-to-r from-[var(--color-primary)]/20 to-transparent border-[var(--color-primary)]' 
                         : 'bg-slate-900/40 border-slate-800 hover:border-slate-600'}
                    `}
                 >
                    <div className="w-24 h-12 bg-slate-950 flex items-center justify-center relative">
                        <img src={w.image} className="w-[90%] opacity-80 mix-blend-luminosity group-hover:mix-blend-normal" />
                        {w.level > 10 && <div className="absolute top-0 right-0 p-0.5 bg-black/80"><Lock size={8} className="text-slate-500" /></div>}
                    </div>
                    <div>
                        <div className={`font-black uppercase text-sm ${selectedWeapon.id === w.id ? 'text-white' : 'text-slate-400'}`}>{w.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono-tech">{w.manufacturer}</div>
                    </div>
                    {selectedWeapon.id === w.id && <ChevronRight className="ml-auto text-[var(--color-primary)]" size={16} />}
                 </div>
             ))}
         </div>

         <div className="h-[45%] border-t border-white/10 bg-slate-950 p-6 flex flex-col overflow-y-auto no-scrollbar">
             <div className="flex justify-between items-center mb-4">
                 <h3 className="text-amber-500 font-black uppercase flex items-center gap-2">
                     <BarChart3 size={16} /> Specifications
                 </h3>
                 <Badge text={`LVL ${selectedWeapon.level}/${selectedWeapon.maxLevel}`} color="bg-slate-800" />
             </div>

             <div className="space-y-3 mb-6">
                 <StatBar label="Damage" value={calculatedStats.damage} preview={selectedWeapon.stats.damage} />
                 <StatBar label="Fire Rate" value={calculatedStats.fireRate} />
                 <StatBar label="Range" value={calculatedStats.range} />
                 <StatBar label="Accuracy" value={calculatedStats.accuracy} />
             </div>

             <div className="mt-auto">
                 <div className="flex justify-between items-center mb-2 border-b border-white/10 pb-1">
                     <span className="text-xs font-bold text-slate-400 uppercase">Current Modifications</span>
                     <span className="text-[10px] text-slate-500 font-mono-tech">CLICK TO EDIT</span>
                 </div>
                 <div className="grid grid-cols-2 gap-2">
                     {slots.map(slot => {
                         const part = currentLoadout[slot];
                         return (
                             <button
                                key={slot}
                                onClick={() => setModdingSlot(slot)}
                                onMouseEnter={() => setHoveredSlot(slot)}
                                onMouseLeave={() => setHoveredSlot(null)}
                                className={`
                                    flex items-center gap-2 p-2 border text-left transition-all
                                    ${hoveredSlot === slot ? 'border-amber-500 bg-amber-500/10' : 'border-slate-800 bg-slate-900 hover:border-slate-600'}
                                `}
                             >
                                 <div className={`w-1.5 h-1.5 rounded-full ${part ? 'bg-cyan-500' : 'bg-slate-600'}`}></div>
                                 <div className="flex-1 min-w-0">
                                     <div className="text-[9px] text-slate-500 font-bold">{slot}</div>
                                     <div className={`text-[10px] font-mono-tech truncate ${part ? 'text-white' : 'text-slate-600'}`}>
                                         {part ? part.name : 'FACTORY'}
                                     </div>
                                 </div>
                             </button>
                         );
                     })}
                 </div>
                 
                 <div className="mt-4 p-2 bg-black/40 border border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 uppercase">Build Value</span>
                    <div className="flex items-center gap-1 text-amber-500 font-mono-tech font-bold text-sm">
                        <DollarSign size={12} />
                        {(Object.values(currentLoadout) as (MarketItem | null)[]).reduce((acc, item) => acc + (item ? item.price : 0), WEAPONS.indexOf(selectedWeapon) * 100 + 500)} CR
                    </div>
                 </div>
             </div>
         </div>
      </div>

      {/* RIGHT COLUMN: 3D VIEW */}
      <div className="flex-1 relative bg-slate-950 flex flex-col">
          <div className="flex-1 relative">
             <InteractiveViewer 
                weapon={selectedWeapon}
                loadout={currentLoadout}
                onPartClick={setModdingSlot}
                highlightSlot={hoveredSlot}
             />
             
             <div className="absolute top-8 left-8 pointer-events-none">
                 <h1 className="text-7xl font-black text-white/5 uppercase tracking-tighter absolute -top-6 -left-6 scale-150 origin-top-left">
                     {selectedWeapon.name}
                 </h1>
                 <div className="relative">
                     <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter drop-shadow-2xl">{selectedWeapon.name}</h2>
                     <p className="text-lg text-amber-500 font-mono-tech mt-2">{selectedWeapon.type} PLATFORM</p>
                 </div>
             </div>
             
             <div className="absolute bottom-8 left-8 right-8 pointer-events-none">
                <div className="max-w-xl bg-black/60 backdrop-blur border-l-4 border-cyan-500 p-4">
                    <p className="text-slate-300 font-mono-tech text-sm leading-relaxed">
                        {selectedWeapon.description}
                    </p>
                </div>
             </div>
          </div>
      </div>
    </div>
  );
};