import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Cpu, 
  Activity, 
  Settings, 
  Gamepad2, 
  Crosshair, 
  BarChart3, 
  Gauge, 
  ShieldCheck,
  Plus,
  Play,
  Maximize2,
  RefreshCw,
  Wifi,
  Monitor,
  Flame,
  Skull,
  Download,
  Smartphone,
  ExternalLink,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
interface Game {
  id: string;
  name: string;
  image: string;
  lastPlayed: string;
  category: string;
}

interface StatPoint {
  time: string;
  fps: number;
  ping: number;
  cpu: number;
}

// --- Components ---

const StatCard = ({ icon: Icon, label, value, unit, color, trend }: any) => (
  <div className="glass-panel rounded-2xl p-4 flex flex-col gap-1 relative overflow-hidden group">
    <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full blur-3xl opacity-10", color)} />
    <div className="flex items-center justify-between">
      <div className={cn("p-2 rounded-lg bg-white/5", color.replace('bg-', 'text-'))}>
        <Icon size={18} />
      </div>
      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{trend}</span>
    </div>
    <div className="mt-2">
      <div className="text-2xl font-mono font-bold text-white">
        {value}<span className="text-xs font-normal text-slate-500 ml-1">{unit}</span>
      </div>
      <div className="text-[11px] text-slate-400 font-medium uppercase tracking-tight">{label}</div>
    </div>
  </div>
);

const GFXSetting = ({ label, options, current, onChange }: any) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{label}</label>
    <div className="grid grid-cols-3 gap-2">
      {options.map((opt: string) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={cn(
            "py-2 px-3 rounded-lg text-xs font-medium transition-all border",
            current === opt 
              ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.1)]" 
              : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:border-white/10"
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

export default function App() {
  const [isBoosting, setIsBoosting] = useState(false);
  const [isOverdrive, setIsOverdrive] = useState(false);
  const [boostProgress, setBoostProgress] = useState(0);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [fps, setFps] = useState(60);
  const [ping, setPing] = useState(24);
  const [cpuUsage, setCpuUsage] = useState(12);
  const [history, setHistory] = useState<StatPoint[]>([]);
  
  const [gfxSettings, setGfxSettings] = useState({
    resolution: '1080p',
    graphics: 'HDR',
    fps: '90 FPS',
    style: 'Realistic',
    shadows: 'Enable',
    msaa: '2x'
  });

  const [games] = useState<Game[]>([
    { id: '1', name: 'Cyberpunk 2077', image: 'https://picsum.photos/seed/cyber/400/225', lastPlayed: '2h ago', category: 'RPG' },
    { id: '2', name: 'Valorant', image: 'https://picsum.photos/seed/val/400/225', lastPlayed: '1d ago', category: 'FPS' },
    { id: '3', name: 'Elden Ring', image: 'https://picsum.photos/seed/elden/400/225', lastPlayed: '3d ago', category: 'Action' },
    { id: '4', name: 'Minecraft', image: 'https://picsum.photos/seed/mine/400/225', lastPlayed: '5d ago', category: 'Sandbox' },
  ]);

  // Simulation logic
  useEffect(() => {
    const interval = setInterval(() => {
      const baseFps = isOverdrive ? 140 : 58;
      const basePing = isOverdrive ? 8 : 20;
      
      const newFps = Math.floor(baseFps + Math.random() * (isOverdrive ? 20 : 5));
      const newPing = Math.floor(basePing + Math.random() * (isOverdrive ? 4 : 10));
      const newCpu = Math.floor((isOverdrive ? 4 : 10) + Math.random() * (isOverdrive ? 5 : 15));
      
      setFps(newFps);
      setPing(newPing);
      setCpuUsage(newCpu);

      setHistory(prev => {
        const newHistory = [...prev, {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          fps: newFps,
          ping: newPing,
          cpu: newCpu
        }].slice(-20);
        return newHistory;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleBoost = () => {
    setIsBoosting(true);
    setBoostProgress(0);
    
    const duration = 3000;
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setBoostProgress((currentStep / steps) * 100);
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setIsBoosting(false);
          // Simulate temporary performance jump
          setFps(120);
          setPing(12);
          setCpuUsage(5);
        }, 500);
      }
    }, interval);
  };

  return (
    <div className={cn(
      "min-h-screen flex flex-col md:flex-row bg-[#0a0a0c] overflow-hidden transition-all duration-700",
      isOverdrive && "overdrive"
    )}>
      {/* Sidebar */}
      <nav className={cn(
        "w-full md:w-20 lg:w-64 glass-panel border-r border-white/5 flex flex-col z-50",
        isOverdrive && "border-red-500/20"
      )}>
        <div className="p-6 flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500",
            isOverdrive 
              ? "bg-red-600 shadow-[0_0_25px_rgba(220,38,38,0.6)]" 
              : "bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]"
          )}>
            {isOverdrive ? <Skull className="text-white fill-white" size={24} /> : <Zap className="text-white fill-white" size={24} />}
          </div>
          <div className="hidden lg:block">
            <h1 className="font-mono font-bold text-white tracking-tighter text-lg leading-none">NEXUS</h1>
            <p className={cn(
              "text-[10px] font-mono tracking-[0.2em] uppercase mt-1 transition-colors duration-500",
              isOverdrive ? "text-red-500" : "text-cyan-500"
            )}>{isOverdrive ? 'OVERDRIVE' : 'Game Booster'}</p>
          </div>
        </div>

        <div className="flex-1 px-4 py-6 flex flex-col gap-2">
          {[
            { id: 'dashboard', icon: Activity, label: 'Dashboard' },
            { id: 'library', icon: Gamepad2, label: 'Game Library' },
            { id: 'gfx', icon: Settings, label: 'GFX Tool' },
            { id: 'stats', icon: BarChart3, label: 'Performance' },
            { id: 'crosshair', icon: Crosshair, label: 'Crosshair' },
            { id: 'apk', icon: Download, label: 'Instalador APK' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex items-center gap-4 p-3 rounded-xl transition-all group",
                activeTab === item.id 
                  ? (isOverdrive ? "bg-red-500/10 text-red-400" : "bg-cyan-500/10 text-cyan-400")
                  : "text-slate-500 hover:bg-white/5 hover:text-slate-300"
              )}
            >
              <item.icon size={20} className={cn(
                activeTab === item.id && (isOverdrive ? "drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" : "drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]")
              )} />
              <span className="hidden lg:block font-medium text-sm">{item.label}</span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="active-pill"
                  className={cn(
                    "ml-auto w-1 h-5 rounded-full hidden lg:block",
                    isOverdrive ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                  )}
                />
              )}
            </button>
          ))}
        </div>

        <div className="p-4 mt-auto">
          <button 
            onClick={() => setIsOverdrive(!isOverdrive)}
            className={cn(
              "w-full p-4 glass-panel rounded-2xl flex flex-col items-center gap-2 group transition-all duration-500",
              isOverdrive ? "border-red-500/40 bg-red-500/5" : "hover:border-white/20"
            )}
          >
            <div className={cn(
              "p-2 rounded-lg transition-colors duration-500",
              isOverdrive ? "bg-red-500 text-white" : "bg-white/5 text-slate-400 group-hover:text-white"
            )}>
              <Flame size={20} className={isOverdrive ? "animate-pulse" : ""} />
            </div>
            <div className="hidden lg:block text-center">
              <span className={cn(
                "text-[10px] font-mono uppercase tracking-widest block",
                isOverdrive ? "text-red-500" : "text-slate-500"
              )}>{isOverdrive ? 'OVERDRIVE ACTIVE' : 'OVERDRIVE MODE'}</span>
              <span className="text-[9px] text-slate-600 mt-1 block">Extreme Performance</span>
            </div>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto custom-scrollbar">
        <div className="scanline-effect" />
        <div className="glitch-overlay" />
        
        {/* Header */}
        <header className={cn(
          "sticky top-0 z-40 glass-panel border-b border-white/5 px-8 py-4 flex items-center justify-between transition-colors duration-500",
          isOverdrive && "border-red-500/10"
        )}>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className={cn(
                "w-2 h-2 rounded-full animate-pulse",
                isOverdrive ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" : "bg-emerald-500"
              )} />
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                {isOverdrive ? 'OVERDRIVE ENGAGED' : 'System Online'}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-slate-500">
              <div className="flex items-center gap-1">
                <Wifi size={14} />
                <span>{ping}ms</span>
              </div>
              <div className="flex items-center gap-1">
                <Monitor size={14} />
                <span>{fps} FPS</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors">
              <RefreshCw size={18} />
            </button>
            <div className="w-px h-6 bg-white/10" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-white">Gamer_X</p>
                <p className="text-[10px] text-cyan-500 font-mono">LEVEL 42</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-[2px]">
                <img 
                  src="https://picsum.photos/seed/avatar/100/100" 
                  className="w-full h-full rounded-full object-cover border-2 border-[#0a0a0c]" 
                  alt="Avatar"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {/* Hero Boost Section */}
                <div className={cn(
                  "relative rounded-3xl overflow-hidden glass-panel p-8 border transition-all duration-700",
                  isOverdrive ? "border-red-500/40 shadow-[0_0_40px_rgba(239,68,68,0.1)]" : "border-cyan-500/20"
                )}>
                  <div className={cn(
                    "absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l pointer-events-none transition-all duration-700",
                    isOverdrive ? "from-red-500/10" : "from-cyan-500/10"
                  )} />
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-md">
                      <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">
                        {isOverdrive ? 'Unleash the Supernova' : 'Optimize Your Experience'}
                      </h2>
                      <p className="text-slate-400 mb-6 leading-relaxed">
                        {isOverdrive 
                          ? 'Overdrive mode bypasses standard safety protocols to deliver maximum hardware throughput and zero-latency routing.'
                          : 'Nexus uses advanced AI algorithms to prioritize game processes, clear cache, and stabilize network latency for competitive play.'}
                      </p>
                      <button 
                        onClick={handleBoost}
                        disabled={isBoosting}
                        className={cn(
                          "gamer-button group relative px-8 py-4 rounded-2xl font-bold text-white flex items-center gap-3 transition-all duration-500",
                          isOverdrive 
                            ? "bg-red-600 shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:shadow-[0_0_50px_rgba(220,38,38,0.6)]" 
                            : "bg-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)]"
                        )}
                      >
                        {isOverdrive ? <Flame className={cn("fill-white transition-transform duration-500", isBoosting && "animate-bounce")} size={20} /> : <Zap className={cn("fill-white transition-transform duration-500", isBoosting && "animate-bounce")} size={20} />}
                        <span>{isBoosting ? 'OPTIMIZING...' : (isOverdrive ? 'SUPERNOVA BOOST' : 'BOOST NOW')}</span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      </button>
                    </div>
                    
                    <div className="relative w-64 h-64 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle
                          cx="128"
                          cy="128"
                          r="110"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="transparent"
                          className="text-white/5"
                        />
                        <motion.circle
                          cx="128"
                          cy="128"
                          r="110"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="transparent"
                          strokeDasharray={2 * Math.PI * 110}
                          initial={{ strokeDashoffset: 2 * Math.PI * 110 }}
                          animate={{ strokeDashoffset: 2 * Math.PI * 110 * (1 - boostProgress / 100) }}
                          className={cn(
                            "transition-colors duration-500",
                            isOverdrive ? "text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]" : "text-cyan-500 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                          )}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-mono font-bold text-white">{Math.round(boostProgress)}%</span>
                        <span className={cn(
                          "text-[10px] font-mono uppercase tracking-widest transition-colors duration-500",
                          isOverdrive ? "text-red-500" : "text-cyan-500"
                        )}>{isOverdrive ? 'OVERCLOCK' : 'Efficiency'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard icon={Monitor} label="Frame Rate" value={fps} unit="FPS" color={isOverdrive ? "bg-red-500" : "bg-cyan-500"} trend={isOverdrive ? "+45%" : "+12%"} />
                  <StatCard icon={Activity} label="Latency" value={ping} unit="MS" color={isOverdrive ? "bg-orange-500" : "bg-emerald-500"} trend={isOverdrive ? "-18ms" : "-4ms"} />
                  <StatCard icon={Cpu} label="CPU Load" value={cpuUsage} unit="%" color={isOverdrive ? "bg-red-600" : "bg-orange-500"} trend={isOverdrive ? "Critical" : "-8%"} />
                  <StatCard icon={Gauge} label="RAM Usage" value={isOverdrive ? "6.8" : "4.2"} unit="GB" color={isOverdrive ? "bg-rose-500" : "bg-purple-500"} trend={isOverdrive ? "Maximized" : "Optimized"} />
                </div>

                {/* Performance Chart */}
                <div className={cn(
                  "glass-panel rounded-3xl p-6 transition-all duration-500",
                  isOverdrive && "border-red-500/10"
                )}>
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-lg font-bold text-white">{isOverdrive ? 'Overdrive Telemetry' : 'Real-time Performance'}</h3>
                      <p className="text-xs text-slate-500">{isOverdrive ? 'Monitoring extreme hardware states' : 'Live monitoring of system resources'}</p>
                    </div>
                    <div className="flex gap-2">
                      <div className={cn(
                        "flex items-center gap-2 px-3 py-1 rounded-full border transition-all duration-500",
                        isOverdrive ? "bg-red-500/10 border-red-500/20" : "bg-cyan-500/10 border-cyan-500/20"
                      )}>
                        <div className={cn("w-2 h-2 rounded-full", isOverdrive ? "bg-red-500" : "bg-cyan-500")} />
                        <span className={cn("text-[10px] font-mono", isOverdrive ? "text-red-400" : "text-cyan-400")}>FPS</span>
                      </div>
                      <div className={cn(
                        "flex items-center gap-2 px-3 py-1 rounded-full border transition-all duration-500",
                        isOverdrive ? "bg-orange-500/10 border-orange-500/20" : "bg-emerald-500/10 border-emerald-500/20"
                      )}>
                        <div className={cn("w-2 h-2 rounded-full", isOverdrive ? "bg-orange-500" : "bg-emerald-500")} />
                        <span className={cn("text-[10px] font-mono", isOverdrive ? "text-orange-400" : "text-emerald-400")}>PING</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={history}>
                        <defs>
                          <linearGradient id="colorFps" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={isOverdrive ? "#ef4444" : "#06b6d4"} stopOpacity={0.3}/>
                            <stop offset="95%" stopColor={isOverdrive ? "#ef4444" : "#06b6d4"} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis 
                          dataKey="time" 
                          stroke="#475569" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false}
                        />
                        <YAxis 
                          stroke="#475569" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: isOverdrive ? '#1a0a0a' : '#151619', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                          itemStyle={{ fontSize: '12px' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="fps" 
                          stroke={isOverdrive ? "#ef4444" : "#06b6d4"} 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorFps)" 
                        />
                        <Line 
                          type="monotone" 
                          dataKey="ping" 
                          stroke={isOverdrive ? "#f97316" : "#10b981"} 
                          strokeWidth={2}
                          dot={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'library' && (
              <motion.div
                key="library"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-white">Game Library</h2>
                    <p className="text-slate-400">Launch your games with optimized settings</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-all">
                    <Plus size={18} />
                    <span>Add Game</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {games.map((game) => (
                    <div key={game.id} className={cn(
                      "group glass-panel rounded-2xl overflow-hidden border transition-all duration-500",
                      isOverdrive ? "border-red-500/10 hover:border-red-500/40" : "border-white/5 hover:border-cyan-500/30"
                    )}>
                      <div className="relative aspect-video overflow-hidden">
                        <img 
                          src={game.image} 
                          alt={game.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <button className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform",
                            isOverdrive 
                              ? "bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.5)]" 
                              : "bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                          )}>
                            <Play className="text-white fill-white ml-1" size={24} />
                          </button>
                        </div>
                        <div className={cn(
                          "absolute top-3 left-3 px-2 py-1 rounded bg-black/60 backdrop-blur-md border text-[10px] font-mono uppercase tracking-widest transition-colors duration-500",
                          isOverdrive ? "border-red-500/20 text-red-400" : "border-white/10 text-cyan-400"
                        )}>
                          {game.category}
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-white mb-1">{game.name}</h4>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-slate-500 uppercase tracking-wider">Last played: {game.lastPlayed}</span>
                          <button className={cn(
                            "transition-colors",
                            isOverdrive ? "text-red-900 hover:text-red-500" : "text-slate-400 hover:text-cyan-400"
                          )}>
                            <Settings size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'gfx' && (
              <motion.div
                key="gfx"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-4xl mx-auto space-y-8"
              >
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-white">GFX Tool</h2>
                  <p className="text-slate-400">Advanced graphics optimization for high-end performance</p>
                </div>

                <div className="glass-panel rounded-3xl p-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  <GFXSetting 
                    label="Resolution" 
                    options={['720p', '1080p', '2K', '4K']} 
                    current={gfxSettings.resolution}
                    onChange={(v: string) => setGfxSettings({...gfxSettings, resolution: v})}
                  />
                  <GFXSetting 
                    label="Graphics" 
                    options={['Smooth', 'Balanced', 'HD', 'HDR']} 
                    current={gfxSettings.graphics}
                    onChange={(v: string) => setGfxSettings({...gfxSettings, graphics: v})}
                  />
                  <GFXSetting 
                    label="FPS" 
                    options={['30 FPS', '60 FPS', '90 FPS', '120 FPS']} 
                    current={gfxSettings.fps}
                    onChange={(v: string) => setGfxSettings({...gfxSettings, fps: v})}
                  />
                  <GFXSetting 
                    label="Style" 
                    options={['Classic', 'Colorful', 'Realistic', 'Soft']} 
                    current={gfxSettings.style}
                    onChange={(v: string) => setGfxSettings({...gfxSettings, style: v})}
                  />
                  <GFXSetting 
                    label="Shadows" 
                    options={['Disable', 'Enable', 'Extreme']} 
                    current={gfxSettings.shadows}
                    onChange={(v: string) => setGfxSettings({...gfxSettings, shadows: v})}
                  />
                  <GFXSetting 
                    label="Anti-Aliasing" 
                    options={['Disable', '2x', '4x']} 
                    current={gfxSettings.msaa}
                    onChange={(v: string) => setGfxSettings({...gfxSettings, msaa: v})}
                  />
                </div>

                <div className="flex justify-center">
                  <button className="px-12 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl font-bold text-white shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)] transition-all flex items-center gap-3">
                    <Maximize2 size={20} />
                    APPLY SETTINGS
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'apk' && (
              <motion.div
                key="apk"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto space-y-8"
              >
                <div className="text-center space-y-4">
                  <div className="inline-flex p-4 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
                    <Smartphone size={48} />
                  </div>
                  <h2 className="text-4xl font-bold text-white tracking-tight">Gerar Instalador APK</h2>
                  <p className="text-slate-400 max-w-lg mx-auto">
                    Transforme este Nexus Booster em um aplicativo Android nativo (.apk) para instalar no seu celular.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
                    <div className="flex items-center gap-3 text-cyan-400">
                      <Info size={20} />
                      <h3 className="font-bold">Passo 1: Copiar Link</h3>
                    </div>
                    <p className="text-sm text-slate-400">Copie o endereço oficial do seu aplicativo para usar no conversor:</p>
                    <div className="p-3 bg-black/40 rounded-xl border border-white/10 flex items-center justify-between group">
                      <code className="text-xs text-cyan-500 truncate mr-2">https://ais-pre-vtfwy5yuuc4xgjuracz5bk-218899047500.us-west2.run.app</code>
                      <button 
                        onClick={() => navigator.clipboard.writeText('https://ais-pre-vtfwy5yuuc4xgjuracz5bk-218899047500.us-west2.run.app')}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-white"
                      >
                        <RefreshCw size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
                    <div className="flex items-center gap-3 text-emerald-400">
                      <ExternalLink size={20} />
                      <h3 className="font-bold">Passo 2: Gerar APK</h3>
                    </div>
                    <p className="text-sm text-slate-400">Use o PWABuilder (da Microsoft) para criar o seu instalador Android:</p>
                    <a 
                      href="https://www.pwabuilder.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 bg-cyan-600 hover:bg-cyan-500 rounded-xl font-bold text-white transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                    >
                      Ir para PWABuilder
                    </a>
                  </div>
                </div>

                <div className="glass-panel rounded-3xl p-8 border border-white/5">
                  <h3 className="text-lg font-bold text-white mb-4">Por que usar APK?</h3>
                  <ul className="space-y-3">
                    {[
                      'Remoção total da barra do navegador',
                      'Ícone nativo na gaveta de aplicativos',
                      'Melhor desempenho de hardware no Android',
                      'Acesso rápido sem digitar URL'
                    ].map((text, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                  <p className="text-xs text-amber-500 leading-relaxed">
                    <strong>Nota:</strong> Após gerar o APK no PWABuilder, você receberá um arquivo .zip. Extraia-o e instale o arquivo .apk no seu celular. Pode ser necessário permitir "Fontes Desconhecidas" nas configurações do Android.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
