import { useEffect, useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    fetch('/api/trends').then(res => res.json()).then(data => setTrends(data));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-red-500">
      <Head>
        <title>TrendLens | 10K Daily Search Club</title>
      </Head>

      <nav className="p-6 border-b border-white/10 flex justify-between items-center backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-2xl font-black italic tracking-tighter uppercase text-red-600">Trend<span className="text-white">Lens</span></h1>
        <div className="flex gap-4">
          <span className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-zinc-400">Live Data: April 6, 2026</span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-8">
        <div className="mb-12">
          <h2 className="text-5xl font-bold mb-4">The 10K Club</h2>
          <p className="text-zinc-500 text-lg">Movies and series crossing 10,000+ Chrome searches in the last 24 hours.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trends.map((item) => (
            <div key={item.id} className="group relative bg-[#111] border border-white/5 rounded-2xl p-6 hover:border-red-500/50 transition-all duration-500">
              <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${item.color} to-transparent rounded-2xl`}></div>
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">{item.category}</span>
                  <span className="px-2 py-1 bg-red-600 text-[10px] font-bold rounded animate-pulse uppercase">{item.status}</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-red-500 transition-colors">{item.title}</h3>
                <div className="flex items-end gap-2 mt-8">
                  <span className="text-4xl font-mono font-black">{item.volume}</span>
                  <span className="text-zinc-600 text-xs mb-2 italic">Daily Searches</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-20 p-10 border-t border-white/5 text-center text-zinc-700 text-xs">
        Data powered by Global Search Metrics. Updated every 60 seconds.
      </footer>
    </div>
  );
    }
    
