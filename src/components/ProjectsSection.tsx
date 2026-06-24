import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ExternalLink, Github, Terminal, Sliders, Play, 
  Trash2, Plus, Sparkles, Filter, Code, Check, Database, Eye 
} from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedDemoProject, setSelectedDemoProject] = useState<Project | null>(null);

  // Collect all unique tech tags across all projects
  const allTags = ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.tags)))];

  const filteredProjects = PROJECTS.filter(p => {
    if (activeFilter === 'All') return true;
    return p.tags.includes(activeFilter);
  });

  return (
    <section id="projects" className="py-20 bg-neutral-50 dark:bg-[#050505] transition-colors border-t border-neutral-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col items-start text-left mb-16">
          <span className="font-mono text-xs font-semibold text-blue-500 tracking-widest uppercase mb-2">PORTFOLIO</span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Featured Projects & Interactive Systems
          </h2>
          <div className="w-12 h-1 bg-blue-500 rounded-full mt-4" />
          <p className="text-neutral-500 dark:text-neutral-400 text-sm font-sans max-w-lg mt-4">
            A selective collection of systems engineering, full-stack micro-modules, and reactive user interfaces. Click "Live Demo" to play with active prototype consoles.
          </p>
        </div>

        {/* Tech Filtering pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <div className="flex items-center gap-1.5 text-neutral-400 dark:text-neutral-500 mr-2">
            <Filter className="w-4 h-4" />
            <span className="font-mono text-xs font-semibold uppercase">Filter:</span>
          </div>
          {allTags.map((tag) => (
            <button
              key={tag}
              id={`project-filter-${tag.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveFilter(tag)}
              className={`px-4 py-2 rounded-xl border font-sans text-xs font-bold transition-all cursor-pointer ${
                activeFilter === tag
                  ? 'border-blue-500 bg-blue-500/10 text-blue-500'
                  : 'border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] text-neutral-600 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-700'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.35 }}
                className="group border border-neutral-200 dark:border-white/10 rounded-3xl overflow-hidden bg-white dark:bg-[#0A0A0A] flex flex-col justify-between hover:border-blue-500/35 dark:hover:border-blue-500/30 transition-all duration-300 shadow-sm"
              >
                {/* Visual Header Grid with Project Specific Neon Gradient */}
                <div className={`relative h-56 w-full overflow-hidden bg-gradient-to-br ${
                  project.id === 'aether' ? 'from-blue-600 to-slate-950' :
                  project.id === 'nexus' ? 'from-sky-500 to-zinc-950' :
                  project.id === 'solstice' ? 'from-emerald-600 to-teal-950' :
                  'from-amber-600 to-orange-950'
                } flex items-center justify-center p-6 select-none`}>
                  {/* Neon Dot Mesh */}
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:16px_16px]" />

                  {/* System UI Frame simulation */}
                  <div className="w-full h-full rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 shadow-xl overflow-hidden flex flex-col p-4 relative text-left">
                    <div className="flex items-center justify-between mb-4">
                      {/* Window close, min, max dots */}
                      <div className="flex items-center gap-1.5 opacity-60">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                      </div>
                      <span className="font-mono text-[9px] text-white/50 tracking-wider">CONSOLE_ENV_3000</span>
                    </div>

                    {/* Specific dynamic screen view based on project */}
                    {project.id === 'aether' && (
                      <div className="flex-1 flex flex-col justify-between font-mono">
                        <div className="flex items-center justify-between text-[11px] text-green-400">
                          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" /> STREAMING_CHANNELS</span>
                          <span>99.9% SECURE</span>
                        </div>
                        {/* Simulated telemetry sine wave traces */}
                        <div className="flex items-end gap-1 h-12 w-full mt-2">
                          {[30, 60, 45, 90, 80, 50, 40, 85, 70, 95, 60, 40, 75, 80, 90, 60, 30].map((h, i) => (
                            <div 
                              key={i} 
                              className="bg-blue-500 rounded-t-sm flex-1" 
                              style={{ height: `${h}%` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {project.id === 'nexus' && (
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-white/80 font-display font-medium text-xs">
                          <span>NEXUS_BOARD.DRAW</span>
                          <span className="text-[10px] bg-violet-500/30 px-1.5 py-0.5 rounded text-violet-300 font-mono">SYNCING...</span>
                        </div>
                        {/* Mock drawing vectors */}
                        <div className="relative flex-1 mt-2 border border-white/5 bg-white/5 rounded-lg flex items-center justify-center">
                          <div className="absolute top-2 left-6 w-8 h-8 rounded-full border border-violet-400 text-violet-400/50 flex items-center justify-center text-[10px] font-mono">CRDT</div>
                          <div className="absolute bottom-1 right-8 w-14 h-14 bg-fuchsia-500/20 rounded-xl rotate-12 border border-fuchsia-500/40" />
                          <div className="w-4 h-4 rounded-full bg-white absolute top-4 right-12 opacity-80 shadow-md animate-pulse" />
                        </div>
                      </div>
                    )}

                    {project.id === 'solstice' && (
                      <div className="flex-1 flex flex-col justify-between font-mono">
                        <div className="flex items-center justify-between text-emerald-400 text-[10px]">
                          <span>DB_SCHEMA_OPTIMIZED</span>
                          <span className="text-white/60">latency: 0.8ms</span>
                        </div>
                        <div className="flex-1 mt-2 border border-white/5 bg-white/5 rounded-lg p-2 flex flex-col justify-center text-[9px] text-white/80 gap-1.5 leading-tight">
                          <div className="flex items-center gap-1.5 text-emerald-400"><Database className="w-3.5 h-3.5" /> QUERY: EXPLAIN ANALYZE SELECT</div>
                          <div className="text-white/50 pl-4">&gt; Heap Scan on public.users (cost=0.00..12.50)</div>
                          <div className="text-white/50 pl-4">&gt; Planning Time: 0.122 ms</div>
                        </div>
                      </div>
                    )}

                    {project.id === 'chroma' && (
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-yellow-400 font-mono text-[10px]">
                          <span>TOKEN_PARSER: ACTIVE</span>
                          <span className="px-1 bg-yellow-500/20 rounded text-[9px]">v1.4.0</span>
                        </div>
                        {/* Accessible components mockup */}
                        <div className="flex items-center gap-2 mt-3 flex-wrap">
                          <div className="px-3 py-1.5 text-xs bg-white text-neutral-950 font-bold rounded-lg shadow-sm">Primary</div>
                          <div className="px-3 py-1.5 text-xs border border-white/20 text-white rounded-lg">Secondary</div>
                          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-bold text-xs">A</div>
                          <div className="w-16 h-4 bg-white/10 rounded-full flex items-center pl-1.5"><div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" /></div>
                        </div>
                      </div>
                    )}

                  </div>

                   {/* Outer absolute indicators */}
                  {project.metrics && (
                    <div className="absolute top-4 right-4 bg-black/75 dark:bg-[#0A0A0A]/90 text-white font-mono text-[10px] font-bold px-2.5 py-1.5 rounded-lg border border-white/10 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-blue-400" />
                      {project.metrics.label}: <span className="text-green-400">{project.metrics.value}</span>
                    </div>
                  )}
                </div>

                {/* Info and links details */}
                <div className="p-6 md:p-8 flex flex-col flex-1 text-left">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-extrabold text-xl text-neutral-900 dark:text-white group-hover:text-blue-500 transition-colors duration-200">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-neutral-500 dark:text-neutral-400 text-sm font-sans mb-6 leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {project.tags.map(t => (
                      <span key={t} className="px-2.5 py-1 font-mono text-[10px] font-semibold rounded-md bg-neutral-100 dark:bg-neutral-850 text-neutral-600 dark:text-neutral-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="h-px bg-neutral-200/50 dark:bg-neutral-800/80 w-full mb-6" />

                  {/* Demo actions trigger */}
                  <div className="flex items-center gap-3.5">
                    <button
                      id={`project-demo-btn-${project.id}`}
                      onClick={() => setSelectedDemoProject(project)}
                      className="px-4.5 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer flex-1 animate-pulse hover:animate-none"
                    >
                      <Eye className="w-4 h-4" />
                      Live Play Demo
                    </button>
                    
                    <a
                      id={`project-git-link-${project.id}`}
                      href={project.githubUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="p-2.5 border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0A0A0A] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white rounded-2xl transition-all cursor-pointer"
                      aria-label="View Source on GitHub"
                    >
                      <Github className="w-4.5 h-4.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Dynamic Overlay Play Live Demo Console */}
      <AnimatePresence>
        {selectedDemoProject && (
          <InteractiveDemoPlayground
            project={selectedDemoProject}
            onClose={() => setSelectedDemoProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ==========================================
   INTEGRATED LIVE DEMO PLAYGROUNDS ENGINE
   ========================================== */
interface InteractiveDemoPlaygroundProps {
  project: Project;
  onClose: () => void;
}

function InteractiveDemoPlayground({ project, onClose }: InteractiveDemoPlaygroundProps) {
  return (
    <motion.div
      id="demo-playground-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
    >
      <motion.div
        initial={{ scale: 0.95, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 15 }}
        className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-250 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="h-4 w-px bg-neutral-300 dark:bg-neutral-800" />
            <span className="font-mono text-xs text-neutral-550 dark:text-neutral-400 flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-blue-500" />
              {project.title} Playground Console
            </span>
          </div>
          <button
            id="demo-modal-close"
            onClick={onClose}
            className="px-3 py-1.5 border border-neutral-250 dark:border-neutral-800 rounded-lg text-xs font-semibold hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 cursor-pointer transition-colors"
          >
            Exit Terminal
          </button>
        </div>

        {/* Demo Stage Container */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {project.id === 'aether' && <AetherDemoPlayground />}
          {project.id === 'nexus' && <NexusDemoPlayground />}
          {project.id === 'solstice' && <SolsticeDemoPlayground />}
          {project.id === 'chroma' && <ChromaDemoPlayground />}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* 1. Aether Telemetry Demo Playground Widget */
function AetherDemoPlayground() {
  const [channelsNo, setChannelsNo] = useState(5);
  const [aggPeriod, setAggPeriod] = useState(500);
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([]);
  const logsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = setInterval(() => {
      const streams = ["STREAM_CORE_VALVES", "CPU_LOAD_NODE2", "RECV_BUS_FRAME", "TEMP_REACTOR_A", "INDEX_FLUSH_DB", "GCP_ROUTING_INGRESS"];
      const rStream = streams[Math.floor(Math.random() * streams.length)];
      const latencyValue = (Math.random() * 4 + 1.2).toFixed(2);
      const isOk = Math.random() > 0.05;
      
      const newLog = `[${new Date().toLocaleTimeString()}] INGEST_OK: ${rStream} - Latency: ${latencyValue}ms - Payload: ${Math.floor(Math.random() * 80 + 20)}kb - Channels: ${channelsNo} | Status: ${isOk ? 'OK' : 'DEVIATION_ALERT'}`;
      
      setTelemetryLogs(prev => [...prev.slice(-30), newLog]);
    }, aggPeriod);

    return () => clearInterval(handle);
  }, [channelsNo, aggPeriod]);

  useEffect(() => {
    if (logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight;
    }
  }, [telemetryLogs]);

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h4 className="font-display font-extrabold text-lg text-neutral-900 dark:text-white mb-1">Aether Stream Telemetry simulator</h4>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Play with ingestion triggers, speed frequencies, and inspect the streaming console trace.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Controls Panel */}
        <div className="md:col-span-4 p-5 rounded-2xl border border-neutral-250 dark:border-white/10 bg-white dark:bg-[#0A0A0A] flex flex-col gap-5">
          <span className="font-mono text-xs font-semibold text-blue-500 tracking-wider">AGGREGATOR_CONTROLS</span>
          
          {/* Slider 1 */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-350 flex justify-between">
              <span>Streaming Threads:</span> <span className="font-mono text-blue-500 font-bold">{channelsNo}</span>
            </label>
            <input
              type="range"
              min="1"
              max="15"
              value={channelsNo}
              onChange={(e) => setChannelsNo(parseInt(e.target.value))}
              className="accent-blue-500 w-full cursor-pointer h-2 bg-neutral-200 dark:bg-neutral-800 rounded-lg"
            />
          </div>

          {/* Slider 2 */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-350 flex justify-between">
              <span>Ingress Update (ms):</span> <span className="font-mono text-blue-500 font-bold">{aggPeriod}ms</span>
            </label>
            <input
              type="range"
              min="100"
              max="1500"
              step="50"
              value={aggPeriod}
              onChange={(e) => setAggPeriod(parseInt(e.target.value))}
              className="accent-blue-500 w-full cursor-pointer h-2 bg-neutral-200 dark:bg-neutral-800 rounded-lg"
            />
          </div>
        </div>

        {/* Streaming Logs output console */}
        <div className="md:col-span-8 flex flex-col h-72 border border-neutral-200 dark:border-neutral-800 bg-black rounded-2xl p-4 shadow-inner overflow-hidden font-mono text-[11px] text-green-400">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-3 shrink-0">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" /> LIVE STREAM INGRESS</span>
            <span className="text-white/40">Hz Frequency: {(1000 / aggPeriod).toFixed(1)}Hz</span>
          </div>

          <div ref={logsRef} className="flex-1 overflow-y-auto pr-2 scrollbar-thin flex flex-col gap-1 text-left">
            {telemetryLogs.map((log, i) => (
              <div 
                key={i} 
                className={log.includes('DEVIATION') ? 'text-red-400 font-semibold' : 'text-green-400'}
              >
                {log}
              </div>
            ))}
            {telemetryLogs.length === 0 && (
              <div className="text-white/40 italic flex items-center justify-center h-full">Booting socket stream pipelines...</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Nexus Canvas Demo Playground Widget */
function NexusDemoPlayground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paintColor, setPaintColor] = useState('#3b82f6'); // default blue
  const [brushSize, setBrushSize] = useState(6);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Clear canvas with base background initially
        ctx.fillStyle = '#1e1b4b'; // deep visual purple background
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Pre-paint some cute network layout node shapes
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 20) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 20) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }

        // Draw helper texts
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.font = '11px sans-serif';
        ctx.fillText('NEXUS BOARD: Drag or write directly inside the zone', 16, 26);
      }
    }
  }, []);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = paintColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    setIsDrawing(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleMouseUpOrLeave = () => {
    setIsDrawing(false);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw grid
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 20) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 20) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
      }
    }
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h4 className="font-display font-extrabold text-lg text-neutral-900 dark:text-white mb-1">Nexus Sketch Canvas</h4>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Test the collaborative whiteboard drawing module. Select your color, brush size and sketch directly in the box below.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Color / stroke palette */}
        <div className="md:col-span-4 p-5 rounded-2xl border border-neutral-250 dark:border-white/10 bg-white dark:bg-[#0A0A0A] flex flex-col gap-5">
          <span className="font-mono text-xs font-semibold text-blue-500 tracking-wider">CANVAS_CONTROLS</span>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-350 font-sans">Select Shader Color:</span>
            <div className="flex items-center gap-2">
              {['#3b82f6', '#a855f7', '#f43f5e', '#10b981', '#f59e0b', '#6366f1'].map(col => (
                <button
                  key={col}
                  onClick={() => setPaintColor(col)}
                  className={`w-7 h-7 rounded-lg border-2 cursor-pointer transition-transform ${
                    paintColor === col ? 'scale-115 border-white dark:border-neutral-900 shadow-md ring-2 ring-blue-500/40' : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: col }}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-350 flex justify-between">
              <span>Brush Size:</span> <span className="font-mono text-blue-500 font-bold">{brushSize}px</span>
            </label>
            <input
              type="range"
              min="2"
              max="24"
              value={brushSize}
              onChange={(e) => setBrushSize(parseInt(e.target.value))}
              className="accent-blue-500 w-full cursor-pointer h-2 bg-neutral-200 dark:bg-neutral-800 rounded-lg"
            />
          </div>

          <div className="h-px bg-neutral-200 dark:bg-neutral-800 w-full" />

          <button
            onClick={handleClear}
            className="w-full py-3 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl font-sans text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
          >
            <Trash2 className="w-4 h-4" /> Clear Canvas Matrix
          </button>
        </div>

        {/* Board Drawing target coordinate box */}
        <div className="md:col-span-8 flex justify-center bg-blue-950/5 rounded-3xl p-2.5 overflow-hidden border border-neutral-200 dark:border-white/10">
          <canvas
            ref={canvasRef}
            width={600}
            height={320}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            className="w-full rounded-xl bg-[#1e1b4b] cursor-crosshair shadow-inner select-none active:scale-[0.99] transition-transform max-w-full"
          />
        </div>
      </div>
    </div>
  );
}

/* 3. Solstice Database Explorer Demo Playground Widget */
function SolsticeDemoPlayground() {
  const [activeQueryId, setActiveQueryId] = useState('q-1');
  const [runningQuery, setRunningQuery] = useState(false);
  const [queryOutput, setQueryOutput] = useState<any[]>([]);
  const [execTrace, setExecTrace] = useState('');

  const queries = [
    {
      id: 'q-1',
      title: 'Fetch Active Users',
      sql: 'SELECT id, email, rating, status FROM users WHERE status = \'ACTIVE\' ORDER BY rating DESCLIMIT 3;',
      output: [
        { id: 2012, email: 'dr.vance@novuslabs.com', rating: '5.0', status: 'ACTIVE' },
        { id: 2490, email: 'marcus.brodie@helixgrid.io', rating: '5.0', status: 'ACTIVE' },
        { id: 1845, email: 'sarah.jenkins@aether.co', rating: '4.9', status: 'ACTIVE' }
      ],
      trace: '-> Index Scan using users_status_index on users  (cost=0.15..14.50 rows=3 width=48)\n   Filter: (status = \'ACTIVE\'::text)\n   Optimization: Index scan matched status predicates. Zero heap fetching.'
    },
    {
      id: 'q-2',
      title: 'Database Size Stats',
      sql: 'SELECT table_name, pg_size_pretty(pg_relation_size(table_name)) AS size FROM tables;',
      output: [
        { table_name: 'telemetry_entries', size: '142 MB' },
        { table_name: 'users', size: '8.4 MB' },
        { table_name: 'collaborative_nodes', size: '128 KB' }
      ],
      trace: '-> Sequential Scan on system tables node  (cost=0.00..1.20 rows=3 width=64)\n   Optimization: Table sizing verified by active process handles.'
    },
    {
      id: 'q-3',
      title: 'Analyze Index Hit Rates',
      sql: 'SELECT schemaname, indexrelname, idx_blks_hit, idx_blks_read FROM pg_statio_user_indexes;',
      output: [
        { schemaname: 'public', indexrelname: 'telemetry_primary_idx', idx_blks_hit: 120421, idx_blks_read: 12 },
        { schemaname: 'public', indexrelname: 'users_email_uniq_idx', idx_blks_hit: 4892, idx_blks_read: 3 }
      ],
      trace: '-> Sequential Scan on statistics descriptors  (cost=0.00..0.45 rows=2 width=128)\n   Optimization: Index Cache hit rate is 99.98%. Fully optimized.'
    }
  ];

  const currentQueryData = queries.find(q => q.id === activeQueryId) || queries[0];

  const handleRunQuery = () => {
    setRunningQuery(true);
    setQueryOutput([]);
    setExecTrace('');

    setTimeout(() => {
      setRunningQuery(false);
      setQueryOutput(currentQueryData.output);
      setExecTrace(currentQueryData.trace);
    }, 700);
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h4 className="font-display font-extrabold text-lg text-neutral-900 dark:text-white mb-1">Solstice PostgreSQL Explorer</h4>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Run safe visual queries on the structured schema indices to analyze processing durations, execution logs, and output sets.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Query selection list */}
        <div className="md:col-span-4 p-5 rounded-2xl border border-neutral-150 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-950/40 flex flex-col gap-4">
          <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 tracking-wider">SELECT_SQL_TEMPLATE</span>
          
          <div className="flex flex-col gap-2">
            {queries.map(q => (
              <button
                key={q.id}
                onClick={() => {
                  setActiveQueryId(q.id);
                  setQueryOutput([]);
                  setExecTrace('');
                }}
                className={`py-3 px-3.5 rounded-xl text-left font-sans text-xs font-semibold border transition-all cursor-pointer ${
                  activeQueryId === q.id
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold'
                    : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                }`}
              >
                {q.title}
              </button>
            ))}
          </div>

          <button
            onClick={handleRunQuery}
            disabled={runningQuery}
            className="w-full py-3.5 bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-700 dark:hover:bg-emerald-650 disabled:bg-neutral-100 disabled:dark:bg-neutral-800 disabled:text-neutral-400 text-white rounded-xl font-sans text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md shadow-emerald-500/10 dark:shadow-emerald-500/3"
          >
            <Play className={`w-3.5 h-3.5 ${runningQuery ? 'animate-ping' : ''}`} />
            {runningQuery ? 'Running Query...' : 'Execute ANALYZE (PgSQL)'}
          </button>
        </div>

        {/* Database Terminal Grid Output */}
        <div className="md:col-span-8 flex flex-col gap-4 font-mono text-xs text-left">
          
          {/* Query Code block */}
          <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-950 text-emerald-400 selection:bg-emerald-500/20">
            <span className="text-[10px] text-white/40 block mb-1 border-b border-white/5 pb-1 select-none">INTERACTIVE_SQL_CONSOLE</span>
            <code className="break-all">{currentQueryData.sql}</code>
          </div>

          {/* Table Response */}
          <div className="flex-1 min-h-60 border border-neutral-200 dark:border-neutral-800 bg-[#090d16] rounded-xl p-4 flex flex-col justify-start overflow-hidden">
            <span className="text-[10px] text-white/30 block mb-3 border-b border-neutral-800 pb-1.5 shrink-0 select-none uppercase">RESULT TABLE STRUCTURE</span>

            {runningQuery ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-2 text-white/50">
                <div className="w-6 h-6 border-2 border-t-emerald-400 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
                <span className="font-mono text-xs tracking-wider">Parsing schema relations...</span>
              </div>
            ) : queryOutput.length > 0 ? (
              <div className="flex-1 overflow-x-auto flex flex-col justify-between">
                <table className="w-full text-left font-mono text-[11px] text-white/90">
                  <thead>
                    <tr className="border-b border-neutral-800 text-white/40 font-semibold uppercase">
                      {Object.keys(queryOutput[0]).map(key => (
                        <th key={key} className="py-2 px-1.5">{key}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {queryOutput.map((row, idx) => (
                      <tr key={idx} className="border-b border-white/5 hover:bg-neutral-900/50">
                        {Object.values(row).map((val: any, cellIdx) => (
                          <td key={cellIdx} className="py-2.5 px-1.5 text-green-400 font-medium">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Query Trace Execution plan */}
                {execTrace && (
                  <div className="mt-4 p-3 rounded-lg bg-black/40 border border-white/5 font-mono text-[10px] text-white/60 text-left">
                    <span className="text-[9px] text-emerald-400/80 block uppercase font-bold mb-1">PG_QUERY_EXPLAIN_TRACE</span>
                    <pre className="whitespace-pre-wrap">{execTrace}</pre>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-white/40 italic">
                Click "Execute ANALYZE" above to compile queries
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

/* 4. Chroma UI component Demo Playground Widget */
function ChromaDemoPlayground() {
  const [accentKey, setAccentKey] = useState<'blue' | 'violet' | 'amber' | 'emerald'>('blue');
  const [clickCount, setClickCount] = useState(0);
  const [testNotification, setTestNotification] = useState<string | null>(null);

  const colors = {
    blue: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/10 active:bg-blue-800 focus:ring-blue-400 border-blue-600/50',
    violet: 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-600/10 active:bg-violet-800 focus:ring-violet-400 border-violet-600/50',
    amber: 'bg-amber-500 hover:bg-amber-600 text-neutral-950 shadow-amber-500/10 active:bg-amber-750 focus:ring-amber-400 border-amber-500/50',
    emerald: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/10 active:bg-emerald-800 focus:ring-emerald-400 border-emerald-600/50',
  };

  const ringColors = {
    blue: 'ring-blue-500/50 border-blue-500',
    violet: 'ring-violet-500/50 border-violet-500',
    amber: 'ring-amber-500/50 border-amber-500',
    emerald: 'ring-emerald-500/50 border-emerald-550',
  };

  const handleTestClick = (type: string) => {
    setClickCount(prev => prev + 1);
    setTestNotification(`Chroma token modified: parsed active theme to '${accentKey}'. Trigger action: ${type} (Clicks: ${clickCount + 1})`);
    
    setTimeout(() => {
      setTestNotification(null);
    }, 4000);
  };

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h4 className="font-display font-extrabold text-lg text-neutral-900 dark:text-white mb-1">Chroma Accessible Design tokens kit</h4>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Modify design theme assets, select layouts, and assert WCAG custom component sizes interactively.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Token selection settings panel */}
        <div className="md:col-span-4 p-5 rounded-2xl border border-neutral-150 dark:border-neutral-800 bg-neutral-50/40 dark:bg-neutral-950/40 flex flex-col gap-5">
          <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wider">THEME_TOKENS_ENGINE</span>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Set Palette Accent:</span>
            <div className="grid grid-cols-2 gap-2">
              {(['blue', 'violet', 'amber', 'emerald'] as const).map(style => (
                <button
                  key={style}
                  onClick={() => setAccentKey(style)}
                  className={`py-2 px-2 border rounded-xl text-xs font-bold capitalize transition-all cursor-pointer flex items-center justify-between ${
                    accentKey === style 
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-black border-neutral-950' 
                      : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800'
                  }`}
                >
                  {style}
                  <div className={`w-3 h-3 rounded-full ${
                    style === 'blue' ? 'bg-blue-600' :
                    style === 'violet' ? 'bg-violet-600' :
                    style === 'amber' ? 'bg-amber-500' : 'bg-emerald-600'
                  }`} />
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-neutral-200 dark:bg-neutral-800 w-full" />
          <div className="text-[10px] font-mono text-neutral-400 leading-normal">
            * Chroma assertions verify that all contrast levels maintain &gt;4.5:1 ratio targets for high clarity, eye safety and readability.
          </div>
        </div>

        {/* Live UI testing preview block */}
        <div className="md:col-span-8 p-6 border border-neutral-200 dark:border-neutral-800 rounded-2xl flex flex-col items-center justify-center min-h-64 relative bg-neutral-50 dark:bg-neutral-950">
          <span className="font-mono text-[9px] text-neutral-400 block mb-5 select-none uppercase tracking-widest absolute top-3 left-4">DYNAMIC_UI_STAGE</span>

          {/* Interactive components preview inside Chroma */}
          <div className="flex flex-col gap-5 items-center w-full max-w-sm">
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleTestClick('PRIMARY_BUTTON')}
                className={`px-5 py-3 rounded-xl text-xs font-semibold cursor-pointer outline-hidden focus:ring-2 transition-all ${colors[accentKey]}`}
              >
                Styled Button
              </button>

              <button
                onClick={() => handleTestClick('ACCENT_CHECKBOX')}
                className={`p-3 border rounded-xl bg-white dark:bg-neutral-900 group hover:scale-[1.05] flex items-center justify-center cursor-pointer transition-all ${ringColors[accentKey]}`}
              >
                <Check className={`w-4 h-4 text-neutral-900 dark:text-white transition-opacity ${clickCount % 2 === 0 ? 'opacity-100' : 'opacity-10'}`} />
              </button>
            </div>

            {/* Input assertion indicator */}
            <div className="w-full relative">
              <input 
                type="text" 
                placeholder="Simulate user text fields keys..."
                className="w-full px-4 py-3 bg-white dark:bg-neutral-900 text-xs rounded-xl border border-neutral-250 dark:border-neutral-800 focus:outline-hidden text-neutral-900 dark:text-white"
                onChange={(e) => handleTestClick(`TEXT_VALUE_CHANGED: "${e.target.value}"`)}
              />
            </div>
          </div>

          {/* Active Toast notifications parsed */}
          <AnimatePresence>
            {testNotification && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-3 left-3 right-3 p-3 bg-neutral-950 text-neutral-100 dark:bg-white dark:text-neutral-900 text-[10px] font-mono rounded-lg flex items-center gap-2 border border-white/10"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-left leading-tight">{testNotification}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
