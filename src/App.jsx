import { useState } from 'react';
import Pertemuan14 from './pertemuan-14/Pertemuan14';

export default function App() {
  const [activeTab, setActiveTab] = useState('portal');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-105 font-sans p-4 sm:p-8 flex flex-col justify-center items-center">
      {activeTab === 'portal' && (
        <div className="w-full max-w-xl bg-slate-900 border border-slate-800 p-8 rounded-3xl text-center shadow-2xl">
          <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full uppercase tracking-wider">
            Tugas Praktikum Susulan
          </span>
          <h1 className="text-3xl font-black text-white mt-4 tracking-tight">Enterprise Portal</h1>
          
          <div className="my-6 bg-slate-950/60 border border-slate-800 p-4 rounded-2xl">
            <p className="font-extrabold text-base text-white">Fudhla</p>
            <p className="text-xs font-mono text-slate-500 mt-0.5">NIM: 2457301059 | Kelas: 2SID</p>
          </div>

          <button 
            onClick={() => setActiveTab('hrm_apps')} 
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-600/25 active:scale-[0.99] cursor-pointer"
          >
            Buka Workspace Dashboard HRM
          </button>
        </div>
      )}

      {activeTab === 'hrm_apps' && (
        <div className="w-full max-w-6xl mx-auto">
          <button 
            onClick={() => setActiveTab('portal')} 
            className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer"
          >
            ← Kembali ke Portal Utama
          </button>
          <Pertemuan14 />
        </div>
      )}
    </div>
  );
}